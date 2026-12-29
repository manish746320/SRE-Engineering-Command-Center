import test from "node:test";
import assert from "node:assert/strict";
import { answerQuestion } from "../src/lib/portfolio-assistant-answers.mjs";

test("technology question routes to the technical skills answer", () => {
  const answer = answerQuestion("What technologies does Manish work with?");
  assert.equal(answer.link?.href, "/skills");
  assert.match(answer.text, /Prometheus/);
  assert.match(answer.text, /OpenTelemetry/);
  assert.match(answer.text, /Terraform/);
});

test("technology synonyms route to the technical skills answer", () => {
  for (const question of ["What is his tech stack?", "Which tools does Manish use?", "List Manish's skills"]) {
    assert.equal(answerQuestion(question).link?.href, "/skills");
  }
});

test("employment questions still route to experience", () => {
  for (const question of ["What SRE experience does Manish have?", "Tell me about his work history", "Where does Manish work?"]) {
    assert.equal(answerQuestion(question).link?.href, "/experience");
  }
});

test("SRE Lab questions route to the operations lab", () => {
  assert.equal(answerQuestion("Show me the SRE Operations Lab.").link?.href, "/command-center");
});

test("plural project question routes to the project case studies", () => {
  const answer = answerQuestion("What engineering projects has Manish built?");
  assert.equal(answer.link?.href, "/projects");
  assert.match(answer.text, /SRE Engineering Command Center/);
  assert.match(answer.text, /Kubernetes workload reliability/);
  assert.match(answer.text, /not claims of client delivery/);
});

test("project question variants route to the project case studies", () => {
  for (const question of [
    "What projects has Manish built?",
    "Show me the engineering projects",
    "What case studies are available?",
    "Show the GitHub repositories",
  ]) {
    assert.equal(answerQuestion(question).link?.href, "/projects", question);
  }
});
