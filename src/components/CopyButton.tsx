import { useEffect, useRef, useState } from "react";
import { Check, Close, Copy } from "./Icons";

type CopyButtonProps = {
  text: string;
  label?: string;
  copiedLabel?: string;
  onDark?: boolean;
  className?: string;
};

async function writeClipboard(text: string) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy path
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(area);
  return ok;
}

export function CopyButton({
  text,
  label = "复制",
  copiedLabel = "已复制",
  onDark = false,
  className = "",
}: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  async function handleCopy() {
    const ok = await writeClipboard(text);
    const next = ok ? "copied" : "failed";
    setStatus(next);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), ok ? 1800 : 2600);
  }

  const shownLabel = status === "copied" ? copiedLabel : status === "failed" ? "复制失败" : label;
  const statusText =
    status === "copied" ? copiedLabel : status === "failed" ? "复制失败，请手动选择命令复制" : "";

  return (
    <>
      <button
        type="button"
        className={`copy-btn ${onDark ? "on-dark" : ""} ${className}`}
        data-copied={status === "copied" ? "true" : status === "failed" ? "failed" : "false"}
        onClick={handleCopy}
        aria-label={status === "idle" ? `${label}：${text.slice(0, 48)}` : shownLabel}
      >
        {status === "copied" ? (
          <Check size={14} />
        ) : status === "failed" ? (
          <Close size={14} />
        ) : (
          <Copy size={14} />
        )}
        <span>{shownLabel}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {statusText}
      </span>
    </>
  );
}
