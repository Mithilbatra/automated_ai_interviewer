"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import React, { useContext, useEffect, useState, useRef } from "react";
import Webcam from "react-webcam";
import { Mic } from "lucide-react";
import { toast } from "sonner";
import { saveAnswer } from "@/app/actions";
import { WebCamContext } from "@/app/dashboard/layout";

// busy is true from the first click on Record until the answer is saved.
const RecordAnswerSection = ({ mockId, activeQuestionIndex, busy, setBusy }) => {
  const [isRecording, setIsRecording] = useState(false);
  const { webCamEnabled, setWebCamEnabled } = useContext(WebCamContext);
  const mediaRecorderRef = useRef(null);

  useEffect(
    () => () => {
      // Leaving mid-recording: drop the unfinished answer and turn the microphone off.
      const recorder = mediaRecorderRef.current;
      if (!recorder) return;
      recorder.onstop = null;
      recorder.stream.getTracks().forEach((track) => track.stop());
    },
    []
  );

  const startRecording = async () => {
    toast.dismiss(); // a new recording replaces the one "Try again" would resend
    setBusy(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // 32 kbps is enough for speech and keeps about 15 minutes under the 4 MB limit in next.config.mjs.
      const recorder = new MediaRecorder(stream, { audioBitsPerSecond: 32000 });
      const chunks = [];

      recorder.ondataavailable = (event) => chunks.push(event.data);
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        submitAnswer(new Blob(chunks, { type: recorder.mimeType }));
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error("Error starting recording:", error);
      toast("Error starting recording. Please check your microphone permissions.");
      setBusy(false);
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setIsRecording(false);
  };

  const submitAnswer = async (audio) => {
    setBusy(true);
    try {
      const form = new FormData();
      form.append("mockId", mockId);
      form.append("questionIndex", activeQuestionIndex);
      form.append("audio", audio);
      const saved = await saveAnswer(form);
      toast(
        saved
          ? "User Answer recorded successfully"
          : "That answer was too short. Please record it again."
      );
    } catch (error) {
      console.error(error);
      toast("Your answer could not be saved.", {
        duration: 30000,
        action: { label: "Try again", onClick: () => submitAnswer(audio) },
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center overflow-hidden">
      <div className="flex flex-col justify-center items-center rounded-lg p-5 bg-black mt-4 w-[30rem] ">
        {webCamEnabled ? (
          <Webcam
            mirrored={true}
            style={{ height: 250, width: "100%", zIndex: 10 }}
          />
        ) : (
          <Image src={"/camera.jpg"} width={200} height={200} alt="Camera placeholder" />
        )}
      </div>
      <div className="md:flex mt-4 md:mt-8 md:gap-5">
        <div className="my-4 md:my-0">
          <Button onClick={() => setWebCamEnabled((prev) => !prev)}>
            {webCamEnabled ? "Close WebCam" : "Enable WebCam"}
          </Button>
        </div>
        <Button
          variant="outline"
          onClick={isRecording ? stopRecording : startRecording}
          disabled={busy && !isRecording}
        >
          {isRecording ? (
            <span className="text-red-400 flex gap-2 ">
              <Mic /> Stop Recording...
            </span>
          ) : busy ? (
            "Saving answer..."
          ) : (
            "Record Answer"
          )}
        </Button>
      </div>
    </div>
  );
};

export default RecordAnswerSection;
