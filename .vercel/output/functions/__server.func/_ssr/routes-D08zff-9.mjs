import { i as __toESM } from "../_runtime.mjs";
import { o as require_jsx_runtime, r as Slot, s as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as ArrowLeftRight, i as CircleAlert, n as RotateCcw, r as Download } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as Root } from "../_libs/@radix-ui/react-label+[...].mjs";
import { n as RadioGroupItem$1, t as RadioGroup$1 } from "../_libs/@radix-ui/react-radio-group+[...].mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "../_libs/@radix-ui/react-slider+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D08zff-9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,background-color,box-shadow,transform,opacity] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:not-disabled:scale-[0.96]", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow-card hover:bg-primary/90",
			secondary: "bg-secondary text-secondary-foreground hover:bg-accent",
			outline: "bg-card text-foreground shadow-card hover:shadow-card-hover",
			ghost: "text-foreground hover:bg-accent"
		},
		size: {
			default: "h-11 px-4",
			lg: "h-12 px-5",
			icon: "size-11"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
function Input({ className, type, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-11 w-full rounded-md border-0 bg-card px-3 text-base text-foreground shadow-card outline-none transition-[box-shadow] duration-150 ease-out placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	});
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
		className: cn("text-sm font-medium text-foreground", className),
		...props
	});
}
function RadioGroup({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup$1, {
		className: cn(className),
		...props
	});
}
function RadioGroupItem({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem$1, {
		className: cn("inline-flex h-11 w-full items-center justify-center rounded-lg px-2 text-sm font-medium text-muted-foreground transition-[color,background-color,box-shadow] duration-150 ease-out hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-[state=checked]:bg-card data-[state=checked]:text-foreground data-[state=checked]:shadow-card", className),
		...props
	});
}
function Slider({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider$1, {
		className: cn("relative flex h-11 w-full touch-none select-none items-center", className),
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
			className: "relative h-1.5 w-full grow overflow-hidden rounded-full bg-secondary",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full bg-primary" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, { className: "relative block size-5 rounded-full bg-primary shadow-card outline-none after:absolute after:top-1/2 after:left-1/2 after:size-11 after:-translate-x-1/2 after:-translate-y-1/2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" })]
	});
}
function Textarea({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("min-h-32 w-full resize-y rounded-lg border-0 bg-card px-3 py-3 text-base text-foreground shadow-card outline-none transition-[box-shadow] duration-150 ease-out placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	});
}
var EC_LEVELS = [
	{
		value: "L",
		label: "L",
		name: "Low",
		hint: "Recovers about 7% damage and holds the most data."
	},
	{
		value: "M",
		label: "M",
		name: "Medium",
		hint: "Recovers about 15% damage. A reliable default."
	},
	{
		value: "Q",
		label: "Q",
		name: "Quartile",
		hint: "Recovers about 25% damage."
	},
	{
		value: "H",
		label: "H",
		name: "High",
		hint: "Recovers about 30% damage. Best for prints that may get scuffed."
	}
];
var HEX_COLOR = /^#([0-9a-fA-F]{6})$/;
var QR_SIZE = {
	min: 128,
	max: 1024,
	step: 16,
	default: 320
};
function filenameFrom(text) {
	return `qr-${text.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "code"}.png`;
}
function linearize(channel) {
	const s = channel / 255;
	return s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4;
}
function luminance(hex) {
	const n = Number.parseInt(hex.slice(1), 16);
	const r = n >> 16 & 255;
	const g = n >> 8 & 255;
	const b = n & 255;
	return .2126 * linearize(r) + .7152 * linearize(g) + .0722 * linearize(b);
}
function contrastRatio(a, b) {
	if (!HEX_COLOR.test(a) || !HEX_COLOR.test(b)) return 21;
	const l1 = luminance(a);
	const l2 = luminance(b);
	const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
	return (hi + .05) / (lo + .05);
}
async function renderQrDataUrl(text, options) {
	const { toDataURL } = await import("../_libs/qrcode.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
	return toDataURL(text, {
		errorCorrectionLevel: options.level,
		width: options.size,
		margin: 4,
		type: "image/png",
		color: {
			dark: options.fg,
			light: options.bg
		}
	});
}
function friendlyQrError(error) {
	const message = error instanceof Error ? error.message : String(error);
	if (/too big|too large|capacity|overflow/i.test(message)) return "This text is too long for the selected error correction. Shorten it or choose a lower level.";
	return "Could not generate a QR code from this text.";
}
var DEFAULT_FG = "#1a1714";
var DEFAULT_BG = "#ffffff";
function MarkIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "2.5",
				y: "2.5",
				width: "7",
				height: "7",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.75"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "4.75",
				y: "4.75",
				width: "2.5",
				height: "2.5",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "14.5",
				y: "2.5",
				width: "7",
				height: "7",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.75"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "16.75",
				y: "4.75",
				width: "2.5",
				height: "2.5",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "2.5",
				y: "14.5",
				width: "7",
				height: "7",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.75"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "4.75",
				y: "16.75",
				width: "2.5",
				height: "2.5",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "14.5",
				y: "14.5",
				width: "2.5",
				height: "2.5",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "19",
				y: "14.5",
				width: "2.5",
				height: "2.5",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "14.5",
				y: "19",
				width: "2.5",
				height: "2.5",
				fill: "currentColor"
			})
		]
	});
}
function EmptyMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 21 21",
		className: "size-44 text-muted-foreground",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "0.5",
				y: "0.5",
				width: "6",
				height: "6",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "2.25",
				y: "2.25",
				width: "2.5",
				height: "2.5",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "14.5",
				y: "0.5",
				width: "6",
				height: "6",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "16.25",
				y: "2.25",
				width: "2.5",
				height: "2.5",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "0.5",
				y: "14.5",
				width: "6",
				height: "6",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "2.25",
				y: "16.25",
				width: "2.5",
				height: "2.5",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "16",
				y: "16",
				width: "1.5",
				height: "1.5",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "13.5",
				y: "16",
				width: "1.5",
				height: "1.5",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "16",
				y: "13.5",
				width: "1.5",
				height: "1.5",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "10",
				y: "10",
				width: "1",
				height: "1",
				fill: "currentColor",
				opacity: "0.45"
			})
		]
	});
}
function ColorField({ id, label, value, onChange }) {
	const [draft, setDraft] = (0, import_react.useState)(value);
	(0, import_react.useEffect)(() => {
		setDraft(value);
	}, [value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor: id,
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative size-11 shrink-0 overflow-hidden rounded-md shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute inset-0",
					style: { backgroundColor: value }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id,
					type: "color",
					value,
					onChange: (event) => onChange(event.target.value),
					className: "absolute inset-0 size-full cursor-pointer opacity-0",
					"aria-label": label
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: `${id}-hex`,
				value: draft,
				spellCheck: false,
				autoCapitalize: "off",
				autoCorrect: "off",
				maxLength: 7,
				"aria-label": `${label} hex value`,
				className: "font-mono text-sm uppercase",
				onChange: (event) => {
					const next = event.target.value;
					setDraft(next);
					if (HEX_COLOR.test(next)) onChange(next.toLowerCase());
				},
				onBlur: () => setDraft(value)
			})]
		})]
	});
}
function QrStudio() {
	const contentId = (0, import_react.useId)();
	const sizeId = (0, import_react.useId)();
	const fgId = (0, import_react.useId)();
	const bgId = (0, import_react.useId)();
	const ecId = (0, import_react.useId)();
	const [text, setText] = (0, import_react.useState)("");
	const [fg, setFg] = (0, import_react.useState)(DEFAULT_FG);
	const [bg, setBg] = (0, import_react.useState)(DEFAULT_BG);
	const [size, setSize] = (0, import_react.useState)(QR_SIZE.default);
	const [level, setLevel] = (0, import_react.useState)("M");
	const [src, setSrc] = (0, import_react.useState)(null);
	const [status, setStatus] = (0, import_react.useState)("empty");
	const [error, setError] = (0, import_react.useState)(null);
	const payload = text.trim();
	const lowContrast = (0, import_react.useMemo)(() => contrastRatio(fg, bg), [fg, bg]) < 4.5;
	const selectedEc = EC_LEVELS.find((item) => item.value === level) ?? EC_LEVELS[1];
	(0, import_react.useEffect)(() => {
		if (!payload) {
			setStatus("empty");
			setSrc(null);
			setError(null);
			return;
		}
		let cancelled = false;
		renderQrDataUrl(payload, {
			size,
			fg,
			bg,
			level
		}).then((url) => {
			if (cancelled) return;
			setSrc(url);
			setStatus("ready");
			setError(null);
		}).catch((reason) => {
			if (cancelled) return;
			setStatus("error");
			setError(friendlyQrError(reason));
		});
		return () => {
			cancelled = true;
		};
	}, [
		payload,
		size,
		fg,
		bg,
		level
	]);
	function handleDownload() {
		if (!src || status !== "ready") return;
		const link = document.createElement("a");
		link.href = src;
		link.download = filenameFrom(payload);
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:py-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 flex size-10 items-center justify-center rounded-lg bg-card text-foreground shadow-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkIcon, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-muted-foreground",
					children: "QR generator"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-4xl leading-tight tracking-tight text-foreground italic sm:text-5xl",
					children: "Quiet Zone"
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-sm text-sm text-muted-foreground sm:text-right",
				children: "Type a URL or any text. The mark updates as you go. Download a PNG when it looks right."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20.5rem]",
			onSubmit: (event) => {
				event.preventDefault();
				handleDownload();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "rounded-3xl bg-card p-4 shadow-card sm:p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2 rounded-2xl bg-secondary/60 p-4 sm:p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: contentId,
								children: "Content"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-xs tabular-nums text-muted-foreground",
								children: [
									payload.length,
									" ",
									payload.length === 1 ? "character" : "characters"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: contentId,
							value: text,
							placeholder: "https:// or any text",
							spellCheck: false,
							autoCapitalize: "off",
							autoCorrect: "off",
							autoComplete: "off",
							onChange: (event) => setText(event.target.value)
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
					className: "lg:col-start-2 lg:row-span-2 lg:sticky lg:top-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-3xl bg-card p-4 shadow-card sm:p-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-4 rounded-2xl bg-secondary/60 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex min-h-64 items-center justify-center rounded-xl bg-secondary px-4 py-8",
								children: [
									status === "ready" && src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src,
										alt: `QR code for ${payload}`,
										width: size,
										height: size,
										className: "h-auto w-full max-w-[240px] outline outline-1 -outline-offset-1 outline-border"
									}) : null,
									status === "empty" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col items-center gap-3 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyMark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Your mark appears here as you type."
										})]
									}) : null,
									status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex max-w-xs flex-col items-center gap-2 px-2 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
											className: "size-6 text-destructive",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-foreground",
											role: "alert",
											children: error
										})]
									}) : null
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-3",
								children: [
									lowContrast && status === "ready" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-start gap-2 text-sm text-warning-foreground",
										role: "status",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
											className: "mt-0.5 size-4 shrink-0",
											"aria-hidden": "true"
										}), "Low contrast — some scanners may fail to read this mark."]
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "submit",
										size: "lg",
										className: "w-full",
										disabled: status !== "ready",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "Download PNG"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-center text-xs text-muted-foreground",
										children: status === "ready" ? `${size} × ${size} · ${selectedEc.name} correction` : "Waiting for content"
									})
								]
							})]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "rounded-3xl bg-card p-4 shadow-card sm:p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-6 rounded-2xl bg-secondary/60 p-4 sm:p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
										id: fgId,
										label: "Foreground",
										value: fg,
										onChange: setFg
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
										id: bgId,
										label: "Background",
										value: bg,
										onChange: setBg
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "ghost",
										onClick: swapColors,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, {}), "Swap colors"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "ghost",
										onClick: resetColors,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), "Ink on white"]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											id: sizeId,
											children: "Size"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-xs tabular-nums text-muted-foreground",
											children: [
												size,
												" × ",
												size,
												" px"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
										min: QR_SIZE.min,
										max: QR_SIZE.max,
										step: QR_SIZE.step,
										value: [size],
										onValueChange: (value) => {
											const next = value[0];
											if (next !== void 0) setSize(next);
										},
										"aria-label": "Size",
										"aria-labelledby": sizeId,
										"aria-valuetext": `${size} pixels`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Preview is scaled to fit. The PNG uses this size, including the quiet zone."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										id: ecId,
										children: "Error correction"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
										value: level,
										onValueChange: (value) => setLevel(value),
										"aria-labelledby": ecId,
										className: "grid grid-cols-4 gap-1 rounded-xl bg-secondary p-1",
										children: EC_LEVELS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
											value: item.value,
											"aria-label": `${item.name} error correction`,
											children: item.label
										}, item.value))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: selectedEc.hint
									})
								]
							})
						]
					})
				})
			]
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-svh bg-background text-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrStudio, {})
	});
}
//#endregion
export { Home as component };
