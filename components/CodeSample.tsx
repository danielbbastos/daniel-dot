type TokenKind = "keyword" | "type" | "string" | "number" | "comment";

/** One line of code: plain text, or [text, kind] for a highlighted token. */
export type CodeLine = (string | [string, TokenKind])[];

export default function CodeSample({
  file,
  lines,
  caption,
  wrap,
}: {
  file: string;
  lines: CodeLine[];
  caption?: string;
  /** Wrap long lines instead of scrolling, for prose such as a prompt. */
  wrap?: boolean;
}) {
  return (
    <figure className={wrap ? "code code-wrap" : "code"}>
      <div className="code-file">{file}</div>
      <pre>
        <code>
          {lines.map((line, i) => (
            <span key={i}>
              {line.map((part, j) =>
                typeof part === "string" ? (
                  part
                ) : (
                  <span key={j} className={`tk-${part[1]}`}>
                    {part[0]}
                  </span>
                ),
              )}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
