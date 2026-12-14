export type ErrorLevel = "L" | "M" | "Q" | "H";

export const EC_LEVELS = [
  {
    value: "L",
    label: "L",
    name: "Low",
    hint: "Recovers about 7% damage and holds the most data.",
  },
  {
    value: "M",
    label: "M",
    name: "Medium",
    hint: "Recovers about 15% damage. A reliable default.",
  },
  {
    value: "Q",
    label: "Q",
    name: "Quartile",
    hint: "Recovers about 25% damage.",
  },
  {
    value: "H",
    label: "H",
    name: "High",
    hint: "Recovers about 30% damage. Best for prints that may get scuffed.",
  },
] as const satisfies ReadonlyArray<{
  value: ErrorLevel;
  label: string;
  name: string;
  hint: string;
}>;

export const HEX_COLOR = /^#([0-9a-fA-F]{6})$/;

export const QR_SIZE = {
  min: 128,
  max: 1024,
  step: 16,
  default: 320,
} as const;

export function filenameFrom(text: string) {
  const slug = text
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return `qr-${slug || "code"}.png`;
}

function linearize(channel: number) {
  const s = channel / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string) {
  const n = Number.parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

export function contrastRatio(a: string, b: string) {
  if (!HEX_COLOR.test(a) || !HEX_COLOR.test(b)) return 21;
  const l1 = luminance(a);
  const l2 = luminance(b);
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

export type QrRenderOptions = {
  size: number;
  fg: string;
  bg: string;
  level: ErrorLevel;
};

type QrRequest = QrRenderOptions & { text: string };
export type QrRenderResult =
  | { request: QrRequest; status: "ready"; src: string }
  | { request: QrRequest; status: "error"; error: string };

export function currentQrPreview(request: QrRequest, result: QrRenderResult | null) {
  if (!request.text.length) return { status: "empty" } as const;
  if (result?.request !== request) return { status: "pending" } as const;
  return result;
}

export async function renderQrDataUrl(text: string, options: QrRenderOptions) {
  const { toDataURL } = await import("qrcode");
  return toDataURL(text, {
    errorCorrectionLevel: options.level,
    width: options.size,
    margin: 4,
    type: "image/png",
    color: {
      dark: options.fg,
      light: options.bg,
    },
  });
}

export function friendlyQrError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  if (/too big|too large|capacity|overflow/i.test(message)) {
    return "This text is too long for the selected error correction. Shorten it or choose a lower level.";
  }
  return "Could not generate a QR code from this text.";
}
