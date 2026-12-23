"use server";
// Anyone can call these exports with any arguments, so each one checks its user and its input.
import { currentUser } from "@clerk/nextjs/server";
import { and, desc, eq, inArray } from "drizzle-orm";
import { db } from "@/utils/db";
import { parseFeedback, parseQuestions } from "@/utils/aiReply";
import { generateJson, transcribe } from "@/utils/GeminiAIModal";
import { MockInterview, Newsletter, Question, UserAnswer } from "@/utils/schema";

const requireUser = async () => {
  const user = await currentUser();
  if (!user) throw new Error("Not signed in");
  return user;
};

// Rows made before createdBy held the user id hold an email, so the user's verified emails count too.
const isMine = (table, user) =>
  inArray(table.createdBy, [
    user.id,
    ...user.emailAddresses
      .filter((email) => email.verification?.status === "verified")
      .map((email) => email.emailAddress),
  ]);

const requireText = (value, maxLength) => {
  if (typeof value !== "string" || !value.trim() || value.length > maxLength)
    throw new Error("Invalid input");
  return value.trim();
};

const readJob = (form) => {
  const jobExperience = requireText(form.jobExperience, 2);
  if (!/^\d+$/.test(jobExperience)) throw new Error("Invalid input");
  return {
    jobPosition: requireText(form.jobPosition, 200),
    jobDesc: requireText(form.jobDesc, 10000),
    jobExperience,
  };
};

const findInterview = async (mockId, user) => {
  const [interview] = await db
    .select()
    .from(MockInterview)
    .where(and(eq(MockInterview.mockId, String(mockId)), isMine(MockInterview, user)));
  return interview
    ? { ...interview, questions: parseQuestions(interview.jsonMockResp) }
    : null;
};

export async function createInterview(form) {
  const user = await requireUser();
  const job = readJob(form);
  const reply = await generateJson(`
  Job Positions: ${job.jobPosition},
  Job Description: ${job.jobDesc},
  Years of Experience: ${job.jobExperience}.
  Based on this information, please provide 5 interview questions with answers as a JSON array of objects with exactly two text fields: "Question" and "Answer".
`);
  const mockId = crypto.randomUUID();
  await db.insert(MockInterview).values({
    ...job,
    mockId,
    jsonMockResp: JSON.stringify(parseQuestions(reply)),
    createdBy: user.id,
    createdAt: new Date().toISOString(),
  });
  return mockId;
}

export async function getInterviews() {
  const user = await requireUser();
  return db
    .select()
    .from(MockInterview)
    .where(isMine(MockInterview, user))
    .orderBy(desc(MockInterview.id));
}

export async function getInterview(mockId) {
  return findInterview(mockId, await requireUser());
}

// Returns false, and saves nothing, when too little was said.
export async function saveAnswer(form) {
  const user = await requireUser();
  const interview = await findInterview(form.get("mockId"), user);
  const question = interview?.questions[Number(form.get("questionIndex"))];
  const audio = form.get("audio");
  if (!question || !(audio instanceof Blob) || !audio.type.startsWith("audio/"))
    throw new Error("Invalid input");

  const userAns = await transcribe(audio);
  if (userAns.length <= 10) return false;

  const reply = await generateJson(`
  Question: ${question.Question}
  User Answer: ${userAns}
  Rate the user's answer to this interview question and say how to improve it.
  Rate only this answer: 1-3 is wrong or off topic, 4-6 is partly right, 7-8 is right with gaps, 9-10 is complete and clear.
  Reply as JSON: {"rating": <whole number from 1 to 10>, "feedback": "<3 to 5 lines of text>"}
`);
  await db.insert(UserAnswer).values({
    ...parseFeedback(reply),
    mockIdRef: interview.mockId,
    question: question.Question,
    correctAns: question.Answer,
    userAns,
    userEmail: user.primaryEmailAddress?.emailAddress,
    createdAt: new Date().toISOString(),
  });
  return true;
}

// One item per question, in order; a question without an answer has no userAns.
export async function getFeedback(mockId) {
  const interview = await getInterview(mockId);
  if (!interview) return [];
  const answers = await db
    .select()
    .from(UserAnswer)
    .where(eq(UserAnswer.mockIdRef, interview.mockId))
    .orderBy(desc(UserAnswer.id));
  // Newest first, so a re-recorded answer replaces the earlier one.
  return interview.questions.map((q) => ({
    question: q.Question,
    correctAns: q.Answer,
    ...answers.find((answer) => answer.question === q.Question),
  }));
}

export async function createQuestions(form) {
  const user = await requireUser();
  const details = {
    ...readJob(form),
    typeQuestion: requireText(form.typeQuestion, 200),
    company: requireText(form.company, 200),
  };
  const reply = await generateJson(`
  Job Positions: ${details.jobPosition},
  Job Description: ${details.jobDesc},
  Years of Experience: ${details.jobExperience},
  Which type of question: ${details.typeQuestion},
  This company previous question: ${details.company},
  Based on this information, please provide 5 interview questions with answers as a JSON array of objects with exactly two text fields: "Question" and "Answer".
`);
  const mockId = crypto.randomUUID();
  await db.insert(Question).values({
    ...details,
    mockId,
    MockQuestionJsonResp: JSON.stringify(parseQuestions(reply)),
    createdBy: user.id,
    createdAt: new Date().toISOString(),
  });
  return mockId;
}

export async function getQuestionSets() {
  const user = await requireUser();
  return db
    .select()
    .from(Question)
    .where(isMine(Question, user))
    .orderBy(desc(Question.id));
}

export async function getQuestionSet(mockId) {
  const user = await requireUser();
  const [set] = await db
    .select()
    .from(Question)
    .where(and(eq(Question.mockId, String(mockId)), isMine(Question, user)));
  return set
    ? { ...set, questions: parseQuestions(set.MockQuestionJsonResp) }
    : null;
}

// shortcut: public and without a rate limit, add one (or a captcha) if spam shows up.
export async function sendContactMessage(form) {
  const newEmail = requireText(form.email, 254);
  if (!/^\S+@\S+\.\S+$/.test(newEmail)) throw new Error("Invalid input");
  await db.insert(Newsletter).values({
    newName: requireText(form.name, 200),
    newEmail,
    newMessage: requireText(form.message, 5000),
    createdAt: new Date().toISOString(),
  });
}
