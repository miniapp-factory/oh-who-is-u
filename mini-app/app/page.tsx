"use client";
import { description, title } from "@/lib/metadata";
import { generateMetadata } from "@/lib/farcaster-embed";
import { useState } from "react";
import { Questionnaire, QuestionnaireProps } from "@/components/questionnaire";
import { PlaylistGenerator } from "@/components/playlist-generator";

export { generateMetadata };

export default function Home() {
  const [platform, setPlatform] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);

  const handleSubmit: QuestionnaireProps["onSubmit"] = (p, a) => {
    setPlatform(p);
    setAnswers(a);
  };

  return (
    <main className="flex flex-col gap-6 place-items-center place-content-center px-4 grow">
      <span className="text-2xl">{title}</span>
      <span className="text-muted-foreground">{description}</span>

      {!platform && <Questionnaire onSubmit={handleSubmit} />}

      {platform && (
        <PlaylistGenerator platform={platform} answers={answers} />
      )}
    </main>
  );
}
