import test from "node:test";
import assert from "node:assert/strict";
import { getContactFormError } from "../src/components/contactFormValidation.js";

test("contact form rejects whitespace-only names", () => {
  assert.equal(getContactFormError({ from_name: "   ", feedback: "A valid message" }).field, "from_name");
});

test("contact form counts message characters after trimming", () => {
  assert.equal(getContactFormError({ from_name: "Ada", feedback: "           " }).field, "feedback");
  assert.equal(getContactFormError({ from_name: "Ada", feedback: "  too short  " }).field, "feedback");
  assert.equal(getContactFormError({ from_name: " Ada ", feedback: "  1234567890  " }), null);
});
