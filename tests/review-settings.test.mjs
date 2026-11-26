import assert from "node:assert/strict";
import test from "node:test";
import { validReviewEndpoint, reviewFormEndpoint } from "../app/lib/review-settings.ts";

test("review submissions stay disabled until a Formspree endpoint is configured", () => {
  assert.equal(validReviewEndpoint(""), undefined);
  assert.ok(reviewFormEndpoint === "" || validReviewEndpoint(reviewFormEndpoint));
});

test("review destination accepts only HTTPS Formspree form endpoints", () => {
  assert.equal(validReviewEndpoint("https://formspree.io/f/example123"), "https://formspree.io/f/example123");
  for (const value of ["http://formspree.io/f/example", "https://evil.example/f/abc", "https://formspree.io.evil.example/f/abc", "https://formspree.io/f/", "javascript:alert(1)", "https://formspree.io/f/abc?redirect=other"]) {
    assert.equal(validReviewEndpoint(value), undefined);
  }
});
