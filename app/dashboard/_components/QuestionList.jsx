"use client";
import React, { useEffect, useState } from "react";
import { getQuestionSets } from "@/app/actions";
import { toast } from "sonner";
import QuestionItemCard from "./QuestionItemCard";
import { Skeleton } from "@/components/ui/skeleton";

const QuestionList = () => {
  // undefined while loading
  const [questionList, setQuestionList] = useState();

  useEffect(() => {
    getQuestionSets().then(setQuestionList, () =>
      toast("Your list could not be loaded. Please reload the page.")
    );
  }, []);

  return (
    <div>
      {questionList?.length === 0 ? (
        <p className="my-3 text-muted-foreground">No questions yet.</p>
      ) : questionList ? (
        <>
          <h2 className="font-medium text-xl">Previous Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-3">
            {questionList.map((question, index) => (
              <QuestionItemCard key={index} question={question} />
            ))}
          </div>
        </>
      ) : (
        <div className="my-10 flex flex-col gap-5">
          <Skeleton className="w-full sm:w-[20rem] h-10 rounded-full animate-pulse bg-gray-300" />
          <Skeleton className="w-full sm:w-[20rem] h-10 rounded-full animate-pulse bg-gray-300" />
        </div>
      )}
    </div>
  );
};

export default QuestionList;
