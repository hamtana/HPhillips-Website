export type MusicProject = {
  title: string;
  description: string;
  tags: string[];
  audioSrc: string;
};

export const musicProjects: MusicProject[] = [
  {
    title: "Floating",
    description:
      "Song for my band, DownsideUp, to be released in 2025. Progress mix available below.",
    tags: ["Logic Pro", "Pro Tools"],
    audioSrc: "/audio/Floating.mp3",
  },
  {
    title: "What Goes Around",
    description: "Song recorded in 2024 as part of a university project.",
    tags: ["Logic Pro", "Pro Tools"],
    audioSrc: "/audio/WhatGoesAround.mp3",
  },
  {
    title: "Runaway",
    description:
      "Song produced for my band DownsideUp, to be released in 2025.",
    tags: ["Logic Pro", "Pro Tools"],
    audioSrc: "/audio/Runaway.mp3",
  },
];
