"use client";
import React, { useEffect, useState } from "react";
import { getInterviews } from "@/app/actions";
import { toast } from "sonner";
import InterviewItemCard from "./InterviewItemCard";
import { Skeleton } from "@/components/ui/skeleton"


const InterviewList = () => {
  // undefined while loading
  const [interviewList, setInterviewList] = useState();

  useEffect(() => {
    getInterviews().then(setInterviewList, () =>
      toast("Your list could not be loaded. Please reload the page.")
    );
  }, []);

  return (
    <div>
      <h2 className="font-medium text-xl">Previous Mock Interview</h2>
  
      {interviewList?.length === 0 ? (
        <p className="my-3 text-muted-foreground">No interviews yet.</p>
      ) : interviewList ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-3">
          {interviewList.map((interview, index) => (
            <InterviewItemCard key={index} interview={interview} />
          ))}
        </div>
      ) : (
        <Skeleton className="w-[100px] h-[20px] rounded-full" />
      )}
    </div>
  );
};

export default InterviewList;
