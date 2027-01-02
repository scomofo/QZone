import { lazy, Suspense, useEffect, useId, useMemo, useState } from "react";
import { ArrowLeftRight, CircleAlert, Download, Grid3X3, QrCode, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import {
  contrastRatio,
  EC_LEVELS,
  filenameFrom,
  friendlyQrError,
  currentQrPreview,
  HEX_COLOR,
  QR_SIZE,
  renderQrDataUrl,
  type ErrorLevel,
  type QrRenderResult,
} from "@/lib/qr";

const DEFAULT_FG = "#1a1714";
const DEFAULT_BG = "#ffffff";
const QrSheet = lazy(() => import("./qr-sheet"));

function MarkIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <rect x="4.75" y="4.75" width="2.5" height="2.5" fill="currentColor" />
      <rect x="14.5" y="2.5" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <rect x="16.75" y="4.75" width="2.5" height="2.5" fill="currentColor" />
      <rect x="2.5" y="14.5" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <rect x="4.75" y="16.75" width="2.5" height="2.5" fill="currentColor" />
      <rect x="14.5" y="14.5" width="2.5" height="2.5" fill="currentColor" />
      <rect x="19" y="14.5" width="2.5" height="2.5" fill="currentColor" />
      <rect x="14.5" y="19" width="2.5" height="2.5" fill="currentColor" />
    </svg>
  );
}

function EmptyMark() {
  return (
    <svg viewBox="0 0 21 21" className="size-44 text-muted-foreground" aria-hidden="true">
      <rect x="0.5" y="0.5" width="6" height="6" fill="none" stroke="currentColor" strokeWidth="1" />
      <rect x="2.25" y="2.25" width="2.5" height="2.5" fill="currentColor" />
      <rect x="14.5" y="0.5" width="6" height="6" fill="none" stroke="currentColor" strokeWidth="1" />
      <rect x="16.25" y="2.25" width="2.5" height="2.5" fill="currentColor" />
      <rect x="0.5" y="14.5" width="6" height="6" fill="none" stroke="currentColor" strokeWidth="1" />
      <rect x="2.25" y="16.25" width="2.5" height="2.5" fill="currentColor" />
      <rect x="16" y="16" width="1.5" height="1.5" fill="currentColor" />
      <rect x="13.5" y="16" width="1.5" height="1.5" fill="currentColor" />
      <rect x="16" y="13.5" width="1.5" height="1.5" fill="currentColor" />
      <rect x="10" y="10" width="1" height="1" fill="currentColor" opacity="0.45" />
    </svg>
  );
}

function ColorField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (hex: string) => void;
}) {
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex items-center gap-2">
        <div className="relative size-11 shrink-0 overflow-hidden rounded-md shadow-card">
          <span className="absolute inset-0" style={{ backgroundColor: value }} />
          <input
            id={id}
            type="color"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="absolute inset-0 size-full cursor-pointer opacity-0"
            aria-label={label}
          />
        </div>
        <Input
          id={`${id}-hex`}
          value={draft}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          maxLength={7}
          aria-label={`${label} hex value`}
          className="font-mono text-sm uppercase"
          onChange={(event) => {
            const next = event.target.value;
            setDraft(next);
            if (HEX_COLOR.test(next)) onChange(next.toLowerCase());
          }}
          onBlur={() => setDraft(value)}
        />
      </div>
    </div>
  );
}

export function QrStudio() {
  const [mode, setMode] = useState("single");
  const [sheetSource, setSheetSource] = useState("");
  const contentId = useId();
  const sizeId = useId();
  const fgId = useId();
  const bgId = useId();
  const ecId = useId();

  const [text, setText] = useState("");
  const [fg, setFg] = useState(DEFAULT_FG);
  const [bg, setBg] = useState(DEFAULT_BG);
  const [size, setSize] = useState<number>(QR_SIZE.default);
  const [level, setLevel] = useState<ErrorLevel>("M");
  const [result, setResult] = useState<QrRenderResult | null>(null);
  const request = useMemo(() => ({ text, size, fg, bg, level }), [text, size, fg, bg, level]);
  const preview = currentQrPreview(request, result);
  const status = preview.status;
  const contrast = useMemo(() => contrastRatio(fg, bg), [fg, bg]);
  const lowContrast = contrast < 4.5;
  const selectedEc = EC_LEVELS.find((item) => item.value === level) ?? EC_LEVELS[1];

  useEffect(() => {
    if (!request.text.length) return;
    let cancelled = false;
    renderQrDataUrl(request.text, request)
      .then(src => {
        if (!cancelled) setResult({ request, status: "ready", src });
      })
      .catch((error: unknown) => {
        if (!cancelled) setResult({ request, status: "error", error: friendlyQrError(error) });
      });
    return () => { cancelled = true; };
  }, [request]);

  function handleDownload() {
    if (preview.status !== "ready") return;
    const link = document.createElement("a");
    link.href = preview.src;
    link.download = filenameFrom(preview.request.text);
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function swapColors() {
    setFg(bg);
    setBg(fg);
  }

  function resetColors() {
    setFg(DEFAULT_FG);
    setBg(DEFAULT_BG);
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:py-16 print:block print:max-w-none print:p-0">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between print:hidden">
        <div className="flex items-start gap-3">
          <span className="mt-1 flex size-10 items-center justify-center rounded-lg bg-card text-foreground shadow-card">
            <MarkIcon className="size-5" />
          </span>
          <div>
            <p className="text-sm font-medium text-muted-foreground">QR generator</p>
            <h1 className="font-display text-4xl leading-tight tracking-tight text-foreground italic sm:text-5xl">
              Quiet Zone
            </h1>
          </div>
        </div>
        <RadioGroup
          aria-label="Output"
          value={mode}
          onValueChange={setMode}
          orientation="horizontal"
          className="grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1 sm:w-80"
        >
          <RadioGroupItem value="single" className="gap-2">
            <QrCode className="size-4" aria-hidden="true" /> Single code
          </RadioGroupItem>
          <RadioGroupItem value="sheet" className="gap-2">
            <Grid3X3 className="size-4" aria-hidden="true" /> Label sheet
          </RadioGroupItem>
        </RadioGroup>
      </header>

      {mode === "sheet" && (
        <Suspense fallback={<p role="status">Opening label sheet…</p>}>
          <QrSheet source={sheetSource} onChange={setSheetSource} />
        </Suspense>
      )}
      <form
        hidden={mode !== "single"}
        className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20.5rem]"
        onSubmit={(event) => {
          event.preventDefault();
          handleDownload();
        }}
      >
        <section className="rounded-3xl bg-card p-4 shadow-card sm:p-5">
          <div className="flex flex-col gap-2 rounded-2xl bg-secondary/60 p-4 sm:p-5">
            <div className="flex items-baseline justify-between gap-3">
              <Label htmlFor={contentId}>Content</Label>
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {text.length} {text.length === 1 ? "character" : "characters"}
              </span>
            </div>
            <Textarea
              id={contentId}
              value={text}
              placeholder="https:// or any text"
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              autoComplete="off"
              onChange={(event) => setText(event.target.value)}
            />
          </div>
        </section>

        <aside className="lg:col-start-2 lg:row-span-2 lg:sticky lg:top-6">
          <div className="rounded-3xl bg-card p-4 shadow-card sm:p-5">
            <div className="flex flex-col gap-4 rounded-2xl bg-secondary/60 p-4">
              <div className="flex min-h-64 items-center justify-center rounded-xl bg-secondary px-4 py-8">
                {preview.status === "ready" ? (
                  <img
                    src={preview.src}
                    alt={`QR code for ${text}`}
                    width={size}
                    height={size}
                    className="h-auto w-full max-w-[240px] outline outline-1 -outline-offset-1 outline-border"
                  />
                ) : null}
                {status === "empty" ? (
                  <div className="flex flex-col items-center gap-3 text-center">
                    <EmptyMark />
                    <p className="text-sm text-muted-foreground">Your mark appears here as you type.</p>
                  </div>
                ) : null}
                {preview.status === "error" ? (
                  <div className="flex max-w-xs flex-col items-center gap-2 px-2 text-center">
                    <CircleAlert className="size-6 text-destructive" aria-hidden="true" />
                    <p className="text-sm text-foreground" role="alert">
                      {preview.error}
                    </p>
                  </div>
                ) : null}
              </div>

              <div className="flex flex-col gap-3">
                {lowContrast && status === "ready" ? (
                  <p className="flex items-start gap-2 text-sm text-warning-foreground" role="status">
                    <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    Low contrast — some scanners may fail to read this mark.
                  </p>
                ) : null}
                <Button type="submit" size="lg" className="w-full" disabled={status !== "ready"}>
                  <Download />
                  Download PNG
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  {status === "ready"
                    ? `${size} × ${size} · ${selectedEc.name} correction`
                    : status === "pending" ? "Generating QR code…" : "Waiting for content"}
                </p>
              </div>
            </div>
          </div>
        </aside>

        <section className="rounded-3xl bg-card p-4 shadow-card sm:p-5">
          <div className="flex flex-col gap-6 rounded-2xl bg-secondary/60 p-4 sm:p-5">
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <ColorField id={fgId} label="Foreground" value={fg} onChange={setFg} />
                <ColorField id={bgId} label="Background" value={bg} onChange={setBg} />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="ghost" onClick={swapColors}>
                  <ArrowLeftRight />
                  Swap colors
                </Button>
                <Button type="button" variant="ghost" onClick={resetColors}>
                  <RotateCcw />
                  Ink on white
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-3">
                <Label id={sizeId}>Size</Label>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {size} × {size} px
                </span>
              </div>
              <Slider
                min={QR_SIZE.min}
                max={QR_SIZE.max}
                step={QR_SIZE.step}
                value={[size]}
                onValueChange={(value) => {
                  const next = value[0];
                  if (next !== undefined) setSize(next);
                }}
                aria-label="Size"
                aria-labelledby={sizeId}
                aria-valuetext={`${size} pixels`}
              />
              <p className="text-sm text-muted-foreground">
                Preview is scaled to fit. The PNG uses this size, including the quiet zone.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <Label id={ecId}>Error correction</Label>
              <RadioGroup
                value={level}
                onValueChange={(value) => setLevel(value as ErrorLevel)}
                aria-labelledby={ecId}
                className="grid grid-cols-4 gap-1 rounded-xl bg-secondary p-1"
              >
                {EC_LEVELS.map((item) => (
                  <RadioGroupItem
                    key={item.value}
                    value={item.value}
                    aria-label={`${item.name} error correction`}
                  >
                    {item.label}
                  </RadioGroupItem>
                ))}
              </RadioGroup>
              <p className="text-sm text-muted-foreground">{selectedEc.hint}</p>
            </div>
          </div>
        </section>
      </form>
    </div>
  );
}
