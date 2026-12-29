"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { answerQuestion } from "@/lib/portfolio-assistant-answers.mjs";

type Message = { role: "assistant" | "visitor"; text: string; link?: { href: string; label: string } };

const quickQuestions = ["What SRE experience does Manish have?", "What technologies does he work with?", "Show me the SRE Operations Lab."];

export function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: "Welcome. I'm the local portfolio guide for Manish Choudhary. Ask me about his experience, engineering skills, projects or credentials." },
  ]);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = input.trim();
    if (!question) return;
    setMessages((current) => [...current, { role: "visitor", text: question }, answerQuestion(question)]);
    setInput("");
  }

  return (
    <div className="portfolio-assistant">
      {open && <section className="assistant-panel" aria-label="Portfolio assistant">
        <div className="assistant-panel-header"><div><span className="assistant-status-dot" /><div><strong>Portfolio guide</strong><small>LOCAL PROFILE Q&amp;A · NO API REQUIRED</small></div></div><button type="button" onClick={() => setOpen(false)} aria-label="Close portfolio guide">×</button></div>
        <div className="assistant-messages" aria-live="polite">
          {messages.map((message, index) => <div className={`assistant-message ${message.role === "visitor" ? "from-visitor" : "from-assistant"}`} key={`${message.role}-${index}`}><p>{message.text}</p>{message.link && <Link href={message.link.href} onClick={() => setOpen(false)}>{message.link.label} →</Link>}</div>)}
        </div>
        {messages.length === 1 && <div className="assistant-quick-questions">{quickQuestions.map((question) => <button type="button" key={question} onClick={() => { setMessages((current) => [...current, { role: "visitor", text: question }, answerQuestion(question)]); }}>{question}</button>)}</div>}
        <form className="assistant-input-row" onSubmit={sendMessage}><label className="sr-only" htmlFor="assistant-question">Ask about the portfolio</label><input id="assistant-question" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about experience, skills..." /><button type="submit" disabled={!input.trim()}>Send</button></form>
        <p className="assistant-disclaimer">Answers use curated public profile content, not a live generative AI model.</p>
      </section>}
      <button className="assistant-launcher" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Close portfolio guide" : "Open portfolio guide"}><span aria-hidden="true">{open ? "×" : "✳"}</span><small>{open ? "Close" : "Ask me"}</small></button>
    </div>
  );
}
