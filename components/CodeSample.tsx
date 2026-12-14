type TokenKind = "keyword" | "type" | "string" | "number" | "comment";

/** One line of code: plain text, or [text, kind] for a highlighted token. */
export type CodeLine = (string | [string, TokenKind])[];

export default function CodeSample({ file, lines }: { file: string; lines: CodeLine[] }) {
  return (
    <figure className="code">
      <figcaption>{file}</figcaption>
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
    </figure>
  );
}
