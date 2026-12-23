"use client";
import { getQuestionSet } from "@/app/actions";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const QuestionSet = () => {
  const { pyqId } = useParams();
  // undefined while loading, null when it can't be opened
  const [questionSet, setQuestionSet] = useState();

  useEffect(() => {
    getQuestionSet(pyqId).then(setQuestionSet, () => setQuestionSet(null));
  }, [pyqId]);

  if (questionSet === null)
    return <h2 className="p-10">These questions could not be opened.</h2>;
  if (!questionSet) return <h2 className="p-10">Loading...</h2>;

  return (
    <div className="p-10">
      <h2 className="font-bold text-2xl">{questionSet.jobPosition}</h2>
      <h2 className="text-gray-500">
        {questionSet.typeQuestion} questions, {questionSet.company}
      </h2>
      {questionSet.questions.map((item, index) => (
        <Collapsible key={index} className="mt-7">
          <CollapsibleTrigger className="p-2 bg-secondary rounded-lg my-2 text-left flex justify-between gap-7 w-full">
            {item.Question} <ChevronDown className="h-5 w-5" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <h2 className="p-2 border rounded-lg bg-green-50 text-sm text-green-900">
              <strong>Answer: </strong>
              {item.Answer}
            </h2>
          </CollapsibleContent>
        </Collapsible>
      ))}
      <Link href="/dashboard/question">
        <Button className="mt-5">All Questions</Button>
      </Link>
    </div>
  );
};

export default QuestionSet;
