// Gemini's reply is untrusted text: drop an optional ``` fence around it, then check the shape.
const parseAiJson = (text) =>
  JSON.parse(text.replace(/^\s*```(?:json)?|```\s*$/g, ""));

export const parseQuestions = (text) => {
  const json = parseAiJson(text);
  // The list sometimes comes wrapped, as in {"questions": [...]}.
  const list = Array.isArray(json)
    ? json
    : Object.values(json ?? {}).find(Array.isArray);
  const questions = (list ?? []).filter(
    (q) => typeof q?.Question === "string" && typeof q.Answer === "string"
  );
  if (!questions.length) throw new Error("No questions in the AI reply");
  return questions;
};

export const parseFeedback = (text) => {
  const [json] = [parseAiJson(text)].flat();
  const rating = parseFloat(json?.rating);
  if (!(rating >= 0 && rating <= 10) || typeof json.feedback !== "string")
    throw new Error("No rating or feedback in the AI reply");
  return { rating, feedback: json.feedback };
};

// An unanswered question scores 0. An old answer saved without a readable rating is left out.
export const overallRating = (items) => {
  const ratings = items
    .map((item) => (item.userAns ? parseFloat(item.rating) : 0))
    .filter((rating) => !Number.isNaN(rating));
  return ratings.length
    ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length
    : 0;
};
