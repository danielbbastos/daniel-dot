import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MODLR3D_REPO_URL, SOAPWIZ_APP_STORE_URL } from "@/lib/links";

// Mirrors cv/cv.html, the source of public/cv.pdf: change both together.

export const metadata: Metadata = {
  title: "CV",
  description: "Daniel Bastos's CV: iOS developer in Swift and SwiftUI, IPMA-certified project manager.",
};

type Role = {
  title: string;
  where?: ReactNode;
  dates: string;
  points?: ReactNode[];
  note?: string;
};

const PROJECTS: Role[] = [
  {
    title: "SoapWiz",
    where: (
      <>
        native iOS app · <a href={SOAPWIZ_APP_STORE_URL}>on the App Store</a>
      </>
    ),
    dates: "May 2026 – present",
    points: [
      "Inventory, recipes and production for soap makers on iPhone and iPad: iOS 18+, Liquid Glass, no dependencies.",
      <>
        Swift Concurrency throughout (main-actor default isolation, async/await, actors); MVVM with{" "}
        <code>@Observable</code> view models; SwiftData with CloudKit sync; recipe import from photos
        with on-device Foundation Models and Vision.
      </>,
      "Thorough Swift Testing coverage on in-memory SwiftData stores, covering soap chemistry, FIFO stock deduction, batch costing, sync health and backup/restore.",
      <>
        Run like a team product: Linear tickets, reviewed pull requests, GitHub Actions CI (xcodebuild
        tests, SwiftLint <code>--strict</code>).
      </>,
    ],
  },
  {
    title: "Modlr3D",
    where: (
      <>
        open-source CAD app · <a href={MODLR3D_REPO_URL}>on GitHub</a>
      </>
    ),
    dates: "Jul 2026 – present",
    points: [
      "Direct-modeling CAD for iPad, iPhone and Mac in SwiftUI: parametric history, a 2D constraint solver, STEP/IGES exchange as exact solids, USDZ with AR preview.",
      "Custom Metal renderer; OpenCASCADE (C++ via Objective-C++) for exact solids, Euclid for meshes.",
      "Built-in assistant (Claude, ChatGPT or Gemini, user's own key) plus a Mac MCP server; localized in 7 languages.",
    ],
  },
];

const OTHER_PROJECTS: ReactNode[] = [
  <>
    <b>Locktone</b>: Mac Lock Screen player for Spotify and Apple Music (AppKit).
  </>,
  <>
    <b>Autóctone</b> (ongoing): scrollytelling site about Portugal&apos;s wildfire crisis (Next.js,
    TypeScript) · floresta-autoctone.pt
  </>,
];

const EARLIER: Role[] = [
  {
    title: "Career break",
    dates: "Jul 2023 – 2024",
    note: "After a layoff at Amyris: permaculture certification, volunteering, then retrained in iOS.",
  },
  {
    title: "Web Developer",
    where: "Amyris Bio Products Portugal",
    dates: "Jun 2022 – Jul 2023",
    points: [
      "Built e-commerce storefronts for the group's six consumer brands with React, Shopify and server-side rendering.",
      "Primary developer on the flagship brand's store, within a distributed, US-based team.",
    ],
  },
  {
    title: "Frontend Developer & Co-designer",
    where: "Effizency / Caixa Mágica Software",
    dates: "Feb 2020 – Jun 2022",
    points: [
      "Built SaaS apps for energy solutions (B2B and B2C) with React frontends and Node.js APIs on a 10–15 person team; helped build the GitLab CI/CD pipeline.",
      "Doubled as the team's designer: shaped components, layouts and the product's visual language.",
    ],
  },
  {
    title: "Systems Analyst",
    where: "Retail Consult",
    dates: "Oct 2018 – Feb 2020",
    note: "Oracle Retail backends (PL/SQL, Java) for a client in Uruguay.",
  },
  {
    title: "Full-stack Developer",
    where: "Honeyboom LLP",
    dates: "Dec 2017 – Oct 2018",
    note: "Company website, solo (Rails, PHP, WordPress).",
  },
];

const SKILLS = [
  {
    label: "iOS",
    value:
      "Swift · SwiftUI · Swift Concurrency · SwiftData · CloudKit · Swift Testing · Metal · Vision · Foundation Models · Swift Charts · UIKit & AppKit interop · C++ interop · String Catalogs · Xcode",
  },
  {
    label: "Project mgmt",
    value: "IPMA Level D certified · planning & scoping · risk management · stakeholder communication · Linear",
  },
  {
    label: "Engineering",
    value:
      "Git · CI/CD (GitHub Actions, GitLab) · code review · SwiftLint · UI design · TypeScript · React · Next.js · Node.js",
  },
];

const EDUCATION = [
  {
    label: "2013 – 2018",
    title: "Licentiate in Computer Engineering Sciences",
    detail: "Faculty of Science, University of Porto (FCUP)",
  },
  {
    label: "2023",
    title: "Certified Project Management Associate, IPMA Level D",
    detail: "APOGEP, Portugal's IPMA member",
  },
  {
    label: "2024",
    title: "iOS development",
    detail: "Stanford CS193p, Developing Apps for iOS · Hacking with Swift, 100 Days of SwiftUI",
  },
  { label: "2024", title: "Permaculture Design Certificate", detail: "Aldeia do Vale" },
];

const BEYOND = [
  {
    label: "Languages",
    value: "Portuguese (native) · English (fluent, C1) · Spanish (fluent, C1) · Japanese (learning)",
  },
  {
    label: "Beyond work",
    value: "Permaculture designer with a garden of my own · chess · analog photography · European Youth Parliament",
  },
];

function RoleBlock({ title, where, dates, points, note }: Role) {
  return (
    <div className="cv-role">
      <div className="cv-role-head">
        <h3>
          {title}
          {where && <span className="cv-where"> · {where}</span>}
        </h3>
        <span className="cv-dates">{dates}</span>
      </div>
      {note && <p>{note}</p>}
      {points && (
        <ul>
          {points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Rows({ rows }: { rows: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="cv-rows">
      {rows.map(({ label, value }, i) => (
        <div key={i}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function CV() {
  return (
    <>
      <div className="cv-page-head">
        <h1 className="page-title">CV</h1>
        <a className="button" href="/cv.pdf" download="daniel-bastos-cv.pdf">
          Download PDF
        </a>
      </div>

      <div className="cv">
        <header className="tile cv-intro reveal">
          <div>
            <h2>Daniel Bastos</h2>
            <p className="cv-role-line">iOS Developer · Porto, Portugal · open to remote</p>
          </div>
          <p>
            iOS developer building native apps in Swift and SwiftUI. I shipped SoapWiz to the App Store
            and build Modlr3D, an open-source CAD app for iPad, iPhone and Mac with its own Metal
            renderer. Before that, five years shipping web interfaces in small teams across engineering,
            design and product. I&apos;m also an IPMA-certified project manager, so I plan, scope and
            communicate the work as well as build it. I care about fluid, accessible interfaces and
            well-tested code that&apos;s easy to change.
          </p>
        </header>

        <section className="tile reveal">
          <span className="tile-label">Experience</span>
          <RoleBlock title="Independent iOS Developer" dates="2024 – present" />
          <div className="cv-nested">
            {PROJECTS.map((role) => (
              <RoleBlock key={role.title} {...role} />
            ))}
            <div className="cv-role">
              <h3>Other projects</h3>
              <ul>
                {OTHER_PROJECTS.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          {EARLIER.map((role) => (
            <RoleBlock key={role.title} {...role} />
          ))}
        </section>

        <section className="tile reveal">
          <span className="tile-label">Skills</span>
          <Rows rows={SKILLS} />
        </section>

        <section className="tile reveal">
          <span className="tile-label">Education &amp; certification</span>
          <Rows
            rows={EDUCATION.map(({ label, title, detail }) => ({
              label,
              value: (
                <>
                  <b>{title}</b>: {detail}
                </>
              ),
            }))}
          />
        </section>

        <section className="tile reveal">
          <span className="tile-label">Languages &amp; beyond work</span>
          <Rows rows={BEYOND} />
        </section>
      </div>
    </>
  );
}
