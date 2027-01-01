import { parse } from "csv-parse/browser/esm/sync";
import { friendlyQrError, renderQrDataUrl } from "./qr.ts";

export const MAX_LABELS = 250;
export const MAX_SOURCE_SIZE = 1024 * 1024;
export const LABELS_PER_PAGE = 30;

export type LabelRow = {
  title: string;
  text: string;
  start: number;
  end: number;
  error?: string;
  src?: string;
};

type Sheet = { rows: LabelRow[]; error?: string };

function rowError(fields: string[]) {
  if (fields.length !== 2) return "Use two columns. Quote values containing commas in a CSV.";
  if (!fields[0].trim()) return "Add a title.";
  if (Array.from(fields[0].trim()).length > 40)
    return "Shorten the title to 40 characters for print.";
  if (!fields[1].trim()) return "Add a link or text.";
  if (fields[1].length > 5596) return "Shorten the content to fit a QR code.";
}

export function parseSheet(source: string): Sheet {
  if (source.length > MAX_SOURCE_SIZE)
    return { rows: [], error: "Use a smaller list (up to 1 MB)." };
  const input = source.replace(/^\uFEFF/, "");
  // Tabs inside quoted CSV fields are content, not column separators.
  const delimiter = input.replace(/"(?:[^"]|"")*"/g, "").includes("\t") ? "\t" : ",";
  let records: { record: string[]; raw: string }[];
  try {
    // csv-parse's sync types omit the { record, raw } wrapper when raw is enabled.
    records = parse(input, {
      delimiter,
      raw: true,
      relax_column_count: true,
      record_delimiter: ["\r\n", "\n", "\r"],
    }) as unknown as typeof records;
  } catch (error) {
    const line = error instanceof Error && "lines" in error ? " near line " + error.lines : "";
    return {
      rows: [],
      error: "Check the quotation marks" + line + ". Double any quotes inside a quoted field.",
    };
  }

  const rows: LabelRow[] = [];
  let first = true;
  let start = source.length - input.length;
  for (const { record, raw } of records) {
    // Textarea selection offsets count CRLF as a single character.
    const end = start + raw.replace(/\r\n?/g, "\n").replace(/\n$/, "").length;
    const [title = "", text = ""] = record;
    if (record.length !== 1 || title.trim()) {
      const header =
        first &&
        record.length === 2 &&
        /^(title|label)$/i.test(title.trim()) &&
        /^(url|content|link|text)$/i.test(text.trim());
      if (!header) rows.push({ title: title.trim(), text, start, end, error: rowError(record) });
      first = false;
    }
    if (rows.length > MAX_LABELS)
      return { rows: [], error: "Split the list into batches of up to " + MAX_LABELS + " labels." };
    start = end + 1;
  }
  return { rows };
}

export async function renderLabel(row: LabelRow): Promise<LabelRow> {
  if (row.error) return row;
  try {
    const src = await renderQrDataUrl(row.text, {
      level: "M",
      size: 480,
      fg: "#000000",
      bg: "#ffffff",
    });
    const image = new Image();
    image.src = src;
    await image.decode();
    return { ...row, src };
  } catch (error) {
    return { ...row, error: friendlyQrError(error).replace(" or choose a lower level", "") };
  }
}
