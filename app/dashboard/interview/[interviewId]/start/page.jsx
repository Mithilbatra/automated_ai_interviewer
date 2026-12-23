"use client";
import { getInterview } from "@/app/actions";
import React, { useState } from "react";
import { useEffect } from "react";
import QuestionSection from "./_components/QuestionSection";
import RecordAnswerSection from "./_components/RecordAnswerSection";
import { Button } from "@/components/ui/button";
import { useParams, useRouter } from "next/navigation";

const StartInterview = () => {
  const { interviewId } = useParams();
  const router = useRouter();
  // undefined while loading, null when it can't be opened
  const [interviewData, setInterviewData] = useState();
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    getInterview(interviewId).then(setInterviewData, () => setInterviewData(null));
  }, [interviewId]);

  if (interviewData === null)
    return <h2 className="my-10">This interview could not be opened.</h2>;
  if (!interviewData) return <h2 className="my-10">Loading...</h2>;

  const lastQuestionIndex = interviewData.questions.length - 1;
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 my-10">
        {/* Question Section */}
        <QuestionSection
          mockInterviewQuestion={interviewData.questions}
          activeQuestionIndex={activeQuestionIndex}
        />

        {/* Video/audio Recording */}
        <RecordAnswerSection
          mockId={interviewData.mockId}
          activeQuestionIndex={activeQuestionIndex}
          busy={busy}
          setBusy={setBusy}
        />
      </div>
      <div className="flex gap-3 my-5 md:my-0 md:justify-end md:gap-6">
        {activeQuestionIndex > 0 && (
          <Button
            disabled={busy}
            onClick={() => setActiveQuestionIndex(activeQuestionIndex - 1)}
          >
            Previous Question
          </Button>
        )}
        {activeQuestionIndex < lastQuestionIndex && (
          <Button
            disabled={busy}
            onClick={() => setActiveQuestionIndex(activeQuestionIndex + 1)}
          >
            Next Question
          </Button>
        )}
        {activeQuestionIndex == lastQuestionIndex && (
          <Button
            disabled={busy}
            onClick={() =>
              router.push("/dashboard/interview/" + interviewId + "/feedback")
            }
          >
            End Interview
          </Button>
        )}
      </div>
    </div>
  );
};

export default StartInterview;
