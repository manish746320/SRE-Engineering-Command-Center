export type AssistantAnswer = {
  role: "assistant";
  text: string;
  link?: { href: string; label: string };
};

export function answerQuestion(question: string): AssistantAnswer;
