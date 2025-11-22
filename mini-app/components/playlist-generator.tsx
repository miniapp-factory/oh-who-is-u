"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export interface PlaylistGeneratorProps {
  platform: string;
  answers: string[];
}

export function PlaylistGenerator({ platform, answers }: PlaylistGeneratorProps) {
  const [playlistUrl, setPlaylistUrl] = useState<string | null>(null);

  useEffect(() => {
    // Placeholder logic: In a real app, you would call an API to create a playlist.
    // Here we just simulate a URL based on the platform and answers.
    const url = `https://example.com/${platform}-playlist?${answers
      .map((a, i) => `q${i + 1}=${encodeURIComponent(a)}`)
      .join("&")}`;
    setPlaylistUrl(url);
  }, [platform, answers]);

  if (!playlistUrl) return null;

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold">Your {platform === "youtube" ? "YouTube Music" : "Spotify"} Playlist</h2>
      <p className="text-muted-foreground">
        Based on your answers, we generated a playlist. Click the link below to open it.
      </p>
      <Button asChild>
        <a href={playlistUrl} target="_blank" rel="noopener noreferrer">
          Open Playlist
        </a>
      </Button>
    </div>
  );
}
