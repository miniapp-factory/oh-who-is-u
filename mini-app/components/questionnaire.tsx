"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export interface QuestionnaireProps {
  onSubmit: (platform: string, answers: string[]) => void;
}

export function Questionnaire({ onSubmit }: QuestionnaireProps) {
  const [platform, setPlatform] = useState<string>("youtube");
  const [answers, setAnswers] = useState<string[]>(Array(5).fill(""));

  const handleAnswerChange = (index: number, value: string) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    onSubmit(platform, answers);
  };

  return (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <h2 className="text-xl font-semibold">Choose a platform</h2>
      <RadioGroup
        value={platform}
        onValueChange={setPlatform}
        className="flex flex-col gap-2"
      >
        <RadioGroupItem value="youtube" id="youtube">
          <label htmlFor="youtube" className="flex items-center gap-2">
            <span>YouTube Music</span>
          </label>
        </RadioGroupItem>
        <RadioGroupItem value="spotify" id="spotify">
          <label htmlFor="spotify" className="flex items-center gap-2">
            <span>Spotify</span>
          </label>
        </RadioGroupItem>
      </RadioGroup>

      <h2 className="text-xl font-semibold">Answer the questions</h2>
      {answers.map((ans, idx) => (
        <div key={idx} className="flex flex-col gap-1">
          <label htmlFor={`q${idx}`} className="text-sm font-medium">
            Question {idx + 1}
          </label>
          <input
            id={`q${idx}`}
            type="text"
            value={ans}
            onChange={(e) => handleAnswerChange(idx, e.target.value)}
            className="border rounded px-2 py-1"
          />
        </div>
      ))}

      <Button onClick={handleSubmit} className="mt-4">
        Generate Playlist
      </Button>
    </div>
  );
}
