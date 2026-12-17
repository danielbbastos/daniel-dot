import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return (
    <>
      <h1 className="page-title">Work</h1>

      <div className="work-grid">
        <Link className="tile tile-soapwiz reveal" href="/work/soapwiz">
          <span className="badge">Live on the App Store</span>
          <h2>SoapWiz</h2>
          <p>Inventory, lye-calculating recipes and costed batches for soap makers. SwiftUI and SwiftData.</p>
          <span className="tile-more">Case study →</span>
        </Link>

        <Link className="tile tile-modlr reveal" href="/work/modlr3d">
          <span className="tile-label">Open source · iPad · iPhone · Mac</span>
          <h2>Modlr3D</h2>
          <p>Direct-modeling CAD with a custom Metal renderer and an assistant for Claude, ChatGPT and Gemini.</p>
          <span className="tile-more">Case study →</span>
        </Link>

        <Link className="tile reveal" href="/work/locktone">
          <span className="tile-label">macOS</span>
          <h2>Locktone</h2>
          <p>
            Spotify and Apple Music controls on the Mac Lock Screen, in Liquid
            Glass, usable without unlocking.
          </p>
          <span className="tile-more">Case study →</span>
        </Link>

        <div className="tile reveal">
          <span className="tile-label">Mac side project</span>
          <h2>Music Inbox</h2>
          <p>
            A menu-bar shortcut that files music into my library, skipping
            songs I already have.
          </p>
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
