import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "About" };

const TIMELINE = [
  {
    when: "Now",
    title: "Building my own apps",
    text: "Soapwiz, now on the App Store, and Modlr3D, an open-source CAD app for iPad, iPhone and Mac. Plus Autóctone, a scrollytelling site about Portugal's wildfires.",
  },
  {
    when: "The reset",
    title: "Permaculture & grounding",
    text: "After a mass layoff and some personal storms, I stepped back to rest and reconnect with nature. I took a permaculture design course, got certified, volunteered — and came back to code with fresh eyes and more energy than I'd had in years.",
  },
  {
    when: "US company",
    title: "Frontend developer",
    text: "Built websites for the group's portfolio of brands with React, Shopify and server-side rendering. The best team I've worked with — open-minded, proactive, funny people where everyone brought ideas to the table.",
  },
  {
    when: "PT startup",
    title: "Frontend developer & co-designer",
    text: "Joined a small team, fell in love with building interfaces, and doubled as the designer — shaping components, layouts and the product's visual language.",
  },
  {
    when: "Where it started",
    title: "Backend & freelance roots",
    text: "Freelance sites with Shopify and Ruby on Rails while still studying, then a first job doing PL/SQL and Java for an Oracle retail backend. It taught me exactly what I didn't want.",
  },
];

export default function About() {
  return (
    <>
      <h1 className="page-title">About</h1>

      <div className="about-grid">
        <div className="tile about-photo reveal">
          <Image
            src="/images/daniel-portrait.jpg"
            alt="Daniel smiling above a valley of terraced rice fields"
            width={830}
            height={830}
            priority
          />
        </div>

        <div className="tile about-story reveal">
          <p>
            I&apos;m a product-minded iOS developer who designs what he
            builds. I&apos;ve been shipping software since 2017: backend
            first, then years of web interfaces, and now native apps for
            iPhone, iPad and Mac in Swift and SwiftUI.
          </p>
          <p>
            Right now I&apos;m building my own apps.{" "}
            <Link href="/work/soapwiz">Soapwiz</Link> is live on the App
            Store: inventory, recipes and costed batches for soap makers,
            designed and engineered end to end.{" "}
            <Link href="/work/modlr3d">Modlr3D</Link> is an open-source CAD
            app with its own Metal renderer and a built-in AI assistant. I run
            both like team products: tickets, reviewed pull requests, CI on
            every change. I work AI-first, with coding agents in my daily
            loop.
          </p>
          <p>
            Before that I built storefronts for a US group&apos;s six consumer
            brands, on the best team I&apos;ve worked with. Earlier, at a small
            Portuguese startup, I fell for interface work and doubled as the
            team&apos;s designer, shaping the components I was building. That
            mix of design and engineering stuck, and native apps are where it
            fits best.
          </p>
          <p>
            I love turning a problem around until I find the angle nobody
            tried. I&apos;m looking for a small, curious team that ships things
            people actually use. Remote, from Porto.
          </p>
          <p className="about-signoff">
            Calm, curious, positive energy. I&apos;d rather ask one more
            question than ship the wrong thing.
          </p>
        </div>

        <div className="tile reveal">
          <span className="tile-label">Off screen</span>
          <p>
            Certified permaculture designer with a garden right next to my
            granddad&apos;s farm. I play chess, make 80s-flavoured music on a
            synth, practice yoga, and run a tiny book club with my girlfriend
            and friends.
          </p>
          <ul className="stickers" aria-label="Things I love">
            <li>permaculture</li>
            <li>chess</li>
            <li>80s synths</li>
            <li>yoga</li>
            <li>book club</li>
          </ul>
        </div>
      </div>

      <h2 className="section-title">Where I&apos;ve been</h2>
      <ol className="timeline">
        {TIMELINE.map(({ when, title, text }) => (
          <li key={title} className="reveal">
            <span className="tile-label">{when}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
