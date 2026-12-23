import assert from "node:assert/strict";
import test from "node:test";
import { overallRating, parseFeedback, parseQuestions } from "./aiReply.js";

const list = [{ Question: "Q1", Answer: "Use ```js\nx\n``` here" }];
const json = JSON.stringify(list);

test("questions: plain, fenced and wrapped replies give the same list", () => {
  assert.deepEqual(parseQuestions(json), list);
  assert.deepEqual(parseQuestions("```json\n" + json + "\n```\n"), list);
  assert.deepEqual(parseQuestions(`{"questions": ${json}}`), list);
});

test("questions: prose, empty and misshapen replies are refused", () => {
  for (const bad of ["Sorry, I can't", "[]", "{}", "null", '[{"question":"q"}]'])
    assert.throws(() => parseQuestions(bad), undefined, bad);
});

test("feedback: reads the rating as a number out of 10", () => {
  assert.deepEqual(parseFeedback('{"rating":"8/10","feedback":"ok"}'), { rating: 8, feedback: "ok" });
  assert.deepEqual(parseFeedback('[{"rating":7,"feedback":"ok"}]'), { rating: 7, feedback: "ok" });
  for (const bad of ['{"rating":"good","feedback":"x"}', '{"rating":85,"feedback":"x"}', '{"rating":8}', "null"])
    assert.throws(() => parseFeedback(bad), undefined, bad);
});

test("overall: unanswered counts as 0, unreadable old ratings are skipped", () => {
  assert.equal(overallRating([{ userAns: "a", rating: "9/10" }, {}, {}]), 3);
  assert.equal(overallRating([{ userAns: "a", rating: "8" }, { userAns: "b", rating: "n/a" }]), 8);
  assert.equal(overallRating([]), 0);
});
