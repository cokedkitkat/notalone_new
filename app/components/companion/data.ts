export type CompanionId = "luna" | "blaze" | "sage" | "nova" | "ember" | "atlas";

export type Companion = {
  id: CompanionId;
  name: string;
  role: string;
  /** Deep colour: icons, accents, the "O" in Tic Tac Toe. */
  strong: string;
  /** Pale colour: panels and backgrounds. Dark text always sits on this. */
  soft: string;
  tagline: string;
  /** Example conversation shown in the hero. Written by us, not real chat history. */
  user: string;
  reply: string;
  /** What they say when you sit down to play. */
  gameLine: string;
};

export const companions: Companion[] = [
  {
    id: "luna",
    name: "Luna",
    role: "Empathy & Reflection",
    strong: "#5B66F0",
    soft: "#E3E6FF",
    tagline: "A calm listener for the late hours.",
    user: "Can't sleep. My brain won't stop.",
    reply: "Then let's give it somewhere to go. What's the loudest thought right now?",
    gameLine: "No rush. I like watching you think.",
  },
  {
    id: "blaze",
    name: "Blaze",
    role: "Energy & Motivation",
    strong: "#E4501E",
    soft: "#FFE2D6",
    tagline: "Quick, funny, and on your side.",
    user: "I have a presentation tomorrow and I'm spiralling.",
    reply: "Spiral cancelled. Give me your opening line and I'll heckle it until it's great.",
    gameLine: "Fair warning: I celebrate loudly.",
  },
  {
    id: "sage",
    name: "Sage",
    role: "Mindfulness & Advice",
    strong: "#23915F",
    soft: "#D6F1E3",
    tagline: "Slows things down when everything is loud.",
    user: "Everything feels like too much today.",
    reply: "Let's make it smaller. Name one thing that's actually on fire, and one that only feels like it.",
    gameLine: "Breathe. It's only a game, and a good one.",
  },
  {
    id: "nova",
    name: "Nova",
    role: "Games & Curiosity",
    strong: "#1587BA",
    soft: "#D5EFFA",
    tagline: "Plays anything, asks odd questions.",
    user: "Bored. Entertain me.",
    reply: "A riddle, a chess opening, or 'worst superpower'? You pick. I'll go easy. Maybe.",
    gameLine: "Finally. I've been waiting all day for this.",
  },
  {
    id: "ember",
    name: "Ember",
    role: "Creative Storyteller",
    strong: "#D13F82",
    soft: "#FADBEA",
    tagline: "Writes stories with you, one line each.",
    user: "Give me a story about a lighthouse keeper.",
    reply: "Mara had kept the light for forty years and nobody had asked who it was for. Tonight, someone knocked.",
    gameLine: "Every move is a sentence. Make it a good one.",
  },
  {
    id: "atlas",
    name: "Atlas",
    role: "Grounded & Reliable",
    strong: "#B97A06",
    soft: "#F7E8C6",
    tagline: "Turns a messy day into a short list.",
    user: "Too much to do and no idea where to start.",
    reply: "Dump it all here, messy is fine. I'll sort it into today, this week, and not my problem.",
    gameLine: "Let's keep it tidy and see who blinks first.",
  },
];

export const defaultCompanion = companions[0];
