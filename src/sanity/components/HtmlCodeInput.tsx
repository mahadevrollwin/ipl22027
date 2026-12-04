"use client";

import { set, unset, type StringInputProps } from "sanity";

/** Monospace textarea for pasting raw HTML / embed markup in Studio. */
export function HtmlCodeInput(props: StringInputProps) {
  const { value, onChange, elementProps } = props;

  return (
    <div style={{ display: "grid", gap: 8 }}>
      <textarea
        {...elementProps}
        value={value || ""}
        rows={14}
        onChange={(event) => {
          const next = event.currentTarget.value;
          onChange(next ? set(next) : unset());
        }}
        style={{
          width: "100%",
          minHeight: 220,
          boxSizing: "border-box",
          borderRadius: 6,
          border: "1px solid var(--card-border-color)",
          background: "var(--card-bg-color)",
          color: "var(--card-fg-color)",
          padding: "10px 12px",
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
          fontSize: 13,
          lineHeight: 1.45,
          resize: "vertical",
        }}
      />
      <p style={{ margin: 0, fontSize: 13, opacity: 0.7 }}>
        Tip: paste iframe embeds, widget snippets, or other trusted HTML. It renders as-is on the
        article page.
      </p>
    </div>
  );
}
