import type { Metadata } from "next";
import Link from "next/link";
import { LOCKTONE_CREDIT_URL } from "@/lib/links";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return (
    <>
      <h1 className="page-title">Work</h1>

      <div className="work-grid">
        <Link className="tile tile-soapwiz reveal" href="/work/soapwiz">
          <span className="badge">Live on the App Store</span>
          <h2>Soapwiz</h2>
          <p>Inventory, lye-calculating recipes and costed batches for soap makers. SwiftUI and SwiftData.</p>
          <span className="tile-more">Case study →</span>
        </Link>

        <Link className="tile tile-modlr reveal" href="/work/modlr3d">
          <span className="tile-label">Open source · iPad · iPhone · Mac</span>
          <h2>Modlr3D</h2>
          <p>Direct-modeling CAD with a custom Metal renderer and an assistant for Claude, ChatGPT and Gemini.</p>
          <span className="tile-more">Case study →</span>
        </Link>

        <div className="tile reveal">
          <span className="tile-label">macOS</span>
          <h2>Locktone</h2>
          <p>
            Spotify and Apple Music controls on the Mac Lock Screen, in Liquid
            Glass. Built on work by <a href={LOCKTONE_CREDIT_URL}>aNasiusA</a>.
          </p>
        </div>

        <div className="tile reveal">
          <span className="tile-label">Side project</span>
          <h2>Music Inbox</h2>
        </div>

        <a
          className="tile reveal"
          href="https://floresta-autoctone.pt"
          target="_blank"
          rel="noreferrer"
        >
          <span className="tile-label">Web</span>
          <h2>Autóctone</h2>
          <p>
            A scrollytelling site about Portugal&apos;s wildfire crisis: how
            native forests resist fire, how eucalyptus took over the landscape,
            and who profits.
          </p>
          <span className="tile-more">floresta-autoctone.pt →</span>
        </a>
      </div>
    </>
  );
}
