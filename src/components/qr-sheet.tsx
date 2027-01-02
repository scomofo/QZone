import { useEffect, useId, useMemo, useRef, useState } from "react";
import { CircleAlert, FileSpreadsheet, Pencil, Printer, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  LABELS_PER_PAGE,
  MAX_LABELS,
  MAX_SOURCE_SIZE,
  parseSheet,
  renderLabel,
  type LabelRow,
} from "@/lib/qr-sheet";

const EXAMPLE = [
  "title,url",
  "Mechanic’s Grip,https://scomofo.github.io/card-tricks/#start-here-path/t206",
  "Overhand Shuffle,https://scomofo.github.io/card-tricks/#start-here-path/t195",
  "Riffle Shuffle,https://scomofo.github.io/card-tricks/#start-here-path/t196",
].join("\n");

function useSheet(source: string) {
  const sheet = useMemo(() => parseSheet(source), [source]);
  const [result, setResult] = useState<{ sheet: typeof sheet; rows: LabelRow[] }>();

  useEffect(() => {
    if (!sheet.rows.length) return;
    let cancelled = false;
    const rows: LabelRow[] = [];
    // Yield between small groups so a new edit can cancel the remaining work.
    async function generate() {
      const batch = sheet.rows.slice(rows.length, rows.length + 5);
      const labels = await Promise.all(batch.map(renderLabel));
      if (cancelled) return;
      rows.push(...labels);
      if (rows.length < sheet.rows.length) timer = setTimeout(generate, 0);
      else setResult({ sheet, rows });
    }
    let timer = setTimeout(generate, 150);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [sheet]);

  const current = result?.sheet === sheet;
  return {
    rows: current ? result.rows : sheet.rows,
    pending: sheet.rows.length > 0 && !current,
    error: sheet.error,
  };
}

export default function QrSheet({
  source,
  onChange,
}: {
  source: string;
  onChange: (value: string) => void;
}) {
  const editorId = useId();
  const editor = useRef<HTMLTextAreaElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const [fileError, setFileError] = useState("");
  const [reading, setReading] = useState(false);
  const { rows, pending, error } = useSheet(source);
  const issues = rows.filter((row) => row.error).length;
  const ready = !reading && !fileError && !pending && rows.length > 0 && !issues;
  const pages = Math.ceil(rows.length / LABELS_PER_PAGE);

  async function importFile(file: File) {
    if (file.size > MAX_SOURCE_SIZE) {
      setFileError("Choose a CSV or TSV file of 1 MB or less.");
      return;
    }
    setReading(true);
    try {
      const text = new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer());
      if (!text.trim()) throw new Error("Empty file");
      onChange(text);
      setFileError("");
    } catch {
      setFileError("Couldn’t read this file. Choose a nonempty UTF-8 CSV or TSV.");
    } finally {
      setReading(false);
    }
  }

  function editRow(row: LabelRow) {
    editor.current?.focus();
    editor.current?.setSelectionRange(row.start, row.end);
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[2fr_3fr] print:block">
      <section className="flex min-w-0 flex-col gap-4 rounded-3xl bg-card p-5 shadow-card lg:sticky lg:top-6 print:hidden">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor={editorId} className="text-base">
            Label data
          </Label>
          <input
            ref={picker}
            type="file"
            accept=".csv,.tsv,text/csv,text/tab-separated-values"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) void importFile(file);
            }}
          />
          <Button variant="secondary" onClick={() => picker.current?.click()} disabled={reading}>
            <Upload /> Import CSV
          </Button>
        </div>
        <div className="flex flex-col gap-3 rounded-xl bg-secondary/60 p-4">
          <p id={editorId + "-hint"} className="text-sm text-muted-foreground">
            Paste two columns from a spreadsheet. Put the title first, then the URL or text.
          </p>
          <Textarea
            id={editorId}
            ref={editor}
            aria-describedby={editorId + "-hint"}
            aria-invalid={!!error || issues > 0}
            className="min-h-48 font-mono text-sm leading-relaxed"
            placeholder={
              "title,url\nMenu,https://example.com/menu\nHours,https://example.com/hours"
            }
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            value={source}
            disabled={reading}
            onChange={(event) => {
              setFileError("");
              onChange(event.target.value);
            }}
          />
          {fileError && (
            <div role="alert" className="text-sm text-destructive">
              {fileError}{" "}
              <button className="underline" onClick={() => setFileError("")}>
                Dismiss
              </button>
            </div>
          )}
          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
          <div role="status" className="text-sm text-muted-foreground">
            {reading ? (
              "Reading file…"
            ) : issues ? (
              <button
                className="text-destructive underline"
                onClick={() => editRow(rows.find((row) => row.error)!)}
              >
                Fix {issues} {issues === 1 ? "label" : "labels"} before printing
              </button>
            ) : pending ? (
              "Generating labels…"
            ) : rows.length ? (
              <span>
                {rows.length} {rows.length === 1 ? "label" : "labels"} · {pages}{" "}
                {pages === 1 ? "page" : "pages"}
              </span>
            ) : (
              "Up to " + MAX_LABELS + " labels"
            )}
          </div>
        </div>
        <Button size="lg" disabled={!ready} onClick={() => window.print()}>
          <Printer /> Print / Save as PDF
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          {LABELS_PER_PAGE} labels per page · Letter or A4 portrait
        </p>
      </section>
      <section aria-label="Sheet preview" className="min-w-0">
        {!rows.length && (
          <div className="flex min-h-96 flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-muted-foreground/40 px-6 text-center print:hidden">
            <FileSpreadsheet
              className="size-10 text-muted-foreground"
              strokeWidth={1.25}
              aria-hidden="true"
            />
            <h2 className="font-display text-3xl italic">
              {error ? "Check your data" : "Your sheet preview"}
            </h2>
            {!source.trim() && (
              <Button variant="outline" onClick={() => onChange(EXAMPLE)} disabled={reading}>
                Try three sample labels
              </Button>
            )}
          </div>
        )}
        {rows.length > 0 && (
          <div className={ready ? "label-pages" : "label-pages print:hidden"}>
            {Array.from({ length: pages }, (_, page) => (
              <div key={page} className="label-page">
                <div className="mb-3 flex justify-between text-sm text-muted-foreground print:hidden">
                  <span>
                    Page {page + 1} of {pages}
                  </span>
                  <span>Select a label to edit its row</span>
                </div>
                <div className="label-grid grid grid-cols-2 sm:grid-cols-3">
                  {rows
                    .slice(page * LABELS_PER_PAGE, (page + 1) * LABELS_PER_PAGE)
                    .map((row, index) => {
                      const number = page * LABELS_PER_PAGE + index + 1;
                      return (
                        <div
                          key={number}
                          className="sheet-label group relative flex min-w-0 flex-col items-center gap-2 p-3 text-center"
                        >
                          <button
                            className="absolute inset-0 hover:bg-primary/5 focus-visible:outline-2 print:hidden"
                            aria-label={"Edit label " + number + " " + row.title}
                            onClick={() => editRow(row)}
                            disabled={reading}
                          >
                            <Pencil className="absolute top-3 right-3 size-4 opacity-0 group-hover:opacity-100" />
                          </button>
                          {row.src ? (
                            <img
                              src={row.src}
                              alt={"QR code for " + row.title}
                              className="size-24"
                            />
                          ) : (
                            <div className="flex size-24 items-center justify-center rounded-md bg-secondary/60">
                              {row.error && <CircleAlert className="size-6 text-destructive" />}
                            </div>
                          )}
                          <span dir="auto" className="w-full text-sm font-medium wrap-anywhere">
                            {row.title || "Label " + number}
                          </span>
                          {row.error ? (
                            <p className="text-xs text-destructive wrap-anywhere">{row.error}</p>
                          ) : (
                            <p
                              dir="auto"
                              className="w-full text-xs whitespace-pre-wrap text-muted-foreground wrap-anywhere print:hidden"
                            >
                              {row.text}
                            </p>
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
