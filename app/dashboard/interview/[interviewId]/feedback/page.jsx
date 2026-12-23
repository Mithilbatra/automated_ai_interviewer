"use client";
import { getFeedback } from "@/app/actions";
import { overallRating } from "@/utils/aiReply";
import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

const Feedback = () => {
  const { interviewId } = useParams();
  const router = useRouter();
  const [feedbackList, setFeedbackList] = useState();

  useEffect(() => {
    getFeedback(interviewId).then(setFeedbackList, () =>
      toast("Could not load the feedback. Please reload the page.")
    );
  }, [interviewId]);

  if (!feedbackList) return <h2 className="p-10">Loading...</h2>;

  const rating = overallRating(feedbackList);
  return (
    <div className="p-10">
      {!feedbackList.some((item) => item.userAns) ? (
        <h2 className="font-bold text-xl text-gray-500 my-5">
          No Interview feedback Record Found
        </h2>
      ) : (
        <>
         <h2 className="text-3xl font-bold text-green-500">Congratulations</h2>
         <h2 className="font-bold text-2xl">Here is your interview feedback</h2>
          <h2 className="text-primary text-lg my-3">
            Your overall interview rating{" "}
            <strong
              className={`${
                rating >= 7 ? "text-green-500" : "text-red-600"
              }`}
            >
              {rating.toFixed(1)}
              <span className="text-foreground">/10</span>
            </strong>
          </h2>
          <h2 className="text-sm text-gray-500">
            Find below interview question with correct answer, Your answer and
            feedback for improvement. Questions you did not answer count as 0.
          </h2>
          {feedbackList.map((item, index) => (
            <Collapsible key={index} className="mt-7">
              <CollapsibleTrigger className="p-2 bg-secondary rounded-lg my-2 text-left flex justify-between gap-7 w-full">
                {item.question} <ChevronDown className="h-5 w-5" />{" "}
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="flex flex-col gap-2">
                  <h2 className="text-red-500 p-2 border rounded-lg">
                    <strong>Rating: </strong>
                    {item.userAns ? item.rating : "Not answered"}
                  </h2>
                  {item.userAns && (
                    <h2 className="p-2 border rounded-lg bg-red-50 text-sm text-red-900">
                      <strong>Your Answer: </strong>
                      {item.userAns}
                    </h2>
                  )}
                  <h2 className="p-2 border rounded-lg bg-green-50 text-sm text-green-900">
                    <strong>Correct Answer: </strong>
                    {item.correctAns}
                  </h2>
                  {item.userAns && (
                    <h2 className="p-2 border rounded-lg bg-blue-50 text-sm text-blue-900">
                      <strong>Feedback: </strong>
                      {item.feedback}
                    </h2>
                  )}
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </>
      )}

      <Button onClick={() => router.replace("/dashboard")}>Go Home</Button>
    </div>
  );
};

export default Feedback;
