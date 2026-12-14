import assert from "node:assert/strict";
import test from "node:test";
import { currentQrPreview, type QrRenderResult } from "./qr.ts";

test("only the PNG for the current exact text and settings can be downloaded", () => {
  const request = { text: "  match me  ", size: 320, fg: "#000000", bg: "#ffffff", level: "M" } as const;
  const rendered: QrRenderResult = { request, status: "ready", src: "png-for-original-request" };
  assert.equal(currentQrPreview(request, rendered), rendered);
  assert.equal(rendered.request.text, "  match me  ");
  for (const edit of [{ text: "match me" }, { size: 640 }, { level: "H" as const }, { fg: "#333333" }, { bg: "#eeeeee" }]) {
    assert.equal(currentQrPreview({ ...request, ...edit }, rendered).status, "pending");
  }
  assert.equal(currentQrPreview({ ...request, text: " " }, null).status, "pending");
  assert.equal(currentQrPreview({ ...request, text: "" }, rendered).status, "empty");
  assert.equal(currentQrPreview(request, { request, status: "error", error: "capacity" }).status, "error");
});
