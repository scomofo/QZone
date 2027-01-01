import assert from "node:assert/strict";
import test from "node:test";
import { currentQrPreview, type QrRenderResult } from "./qr.ts";
import { MAX_LABELS, parseSheet } from "./qr-sheet.ts";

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

test("sheet imports keep exact payloads, guided links, and row order", () => {
  const prefix = "https://scomofo.github.io/card-tricks/#start-here-path/";
  const csv = '\uFEFFtitle,url\r\n"Grip, first",' + prefix + 't206\r\n\r\n"Cut ""A""",' + prefix + 't5\r\n';
  const { rows } = parseSheet(csv);
  assert.deepEqual(rows.map(row => [row.title, row.text, row.error]), [
    ["Grip, first", prefix + "t206", undefined],
    ['Cut "A"', prefix + "t5", undefined],
  ]);
  const textarea = csv.replaceAll("\r\n", "\n");
  assert.equal(textarea.slice(rows[1].start, rows[1].end), '"Cut ""A""",' + prefix + "t5");
  const pasted = 'A, B\t"  line one\nline two  "\nAgain\t0007\nAgain\t0007';
  const labels = parseSheet(pasted).rows;
  assert.deepEqual(labels.map(row => row.text), ["  line one\nline two  ", "0007", "0007"]);
  assert.equal(pasted.slice(labels[2].start, labels[2].end), "Again\t0007");
});

test("bad rows stay in position and invalid sheets cannot be partially printed", () => {
  const { rows } = parseSheet("A,1\n,2\nB,\nExtra,3,4\nC,5");
  assert.deepEqual(rows.map(row => Boolean(row.error)), [false, true, true, true, false]);
  assert.match(parseSheet("A,1\nB,\"unfinished").error ?? "", /quotation/);
  assert.match(parseSheet("a".repeat(41) + ",link").rows[0].error ?? "", /40/);
  assert.equal(parseSheet("title,url\n").rows.length, 0);
  assert.equal(parseSheet("A,b\n".repeat(MAX_LABELS)).rows.length, MAX_LABELS);
  const oversized = parseSheet("A,b\n".repeat(MAX_LABELS + 1));
  assert.ok(oversized.error);
  assert.equal(oversized.rows.length, 0);
});
