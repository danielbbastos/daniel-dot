import type { ReactNode } from "react";
import Link from "next/link";
import CaseIndex from "@/components/CaseIndex";
import DeviceFrame, { type Shot } from "@/components/DeviceFrame";
import ShotFan from "@/components/ShotFan";

type Section = {
  id: string;
  /** Short name for the side index. */
  label: string;
  title: string;
  body: ReactNode;
};

type Props = {
  theme: "soapwiz" | "modlr";
  name: string;
  badge?: string;
  tagline: string;
  cta: { href: string; label: string; appStore?: boolean };
  shots: Shot[];
  /** Show the shots as a cycling fan instead of side by side. */
  fan?: boolean;
  facts: { label: string; value: string }[];
  sections: Section[];
  next: { href: string; name: string };
  footnote: string;
};

export function CasePoints({
  items,
  columns,
}: {
  items: { title: string; text: string }[];
  columns: 2 | 3;
}) {
  return (
    <div className={`case-points cols-${columns}`}>
      {items.map(({ title, text }) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

function AppStoreGlyph() {
  return (
    <svg className="app-store-glyph" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="5.5" fill="currentColor" />
      <path
        d="M13.6 6.2 8 16M10.4 6.2 16 16M6.2 13.6h8.4M15.4 13.6h2.4M6.6 17.6l.9-1.6"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export default function CaseStudy({
  theme,
  name,
  badge,
  tagline,
  cta,
  shots,
  fan,
  facts,
  sections,
  next,
  footnote,
}: Props) {
  const number = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <article className={`case-${theme}`}>
      <header className="case-hero reveal">
        <div className="case-intro">
          <Link className="back-link" href="/work">
            ← all work
          </Link>
          {badge && <span className="badge">{badge}</span>}
          <h1>{name}</h1>
          <p>{tagline}</p>
          <a className="case-cta" href={cta.href}>
            {cta.appStore && <AppStoreGlyph />}
            {cta.label}
          </a>
        </div>
        {fan ? (
          <ShotFan shots={shots} />
        ) : (
          <div className="case-shots">
            {shots.map((shot) => (
              <DeviceFrame key={shot.alt} {...shot} />
            ))}
          </div>
        )}
      </header>

      <dl className="case-facts reveal">
        {facts.map(({ label, value }) => (
          <div key={label} className="tile">
            <dt className="tile-label">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="case-body">
        <CaseIndex
          items={sections.map(({ id, label }, i) => ({ id, label: `${number(i)} ${label}` }))}
        />
        <div className="case-content">
          {sections.map(({ id, title, body }, i) => (
            <section key={id} id={id} className="case-section">
              <h2>
                <span className="case-num">{number(i)}</span>
                {title}
              </h2>
              {body}
            </section>
          ))}
          <div>
            <Link className="case-next" href={next.href}>
              <span className="tile-label">Next case study</span>
              <strong>{next.name} →</strong>
            </Link>
            <p className="tile-label case-footnote">{footnote}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
