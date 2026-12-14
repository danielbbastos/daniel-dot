import Image from "next/image";
import Link from "next/link";
import DeviceFrame from "@/components/DeviceFrame";
import { LOCKTONE_CREDIT_URL } from "@/lib/links";

export default function Home() {
  return (
    <div className="bento">
      <section className="tile bento-hero reveal">
        <Image
          className="portrait"
          src="/images/daniel-portrait.jpg"
          alt="Daniel smiling above a valley of terraced rice fields"
          width={144}
          height={144}
          priority
        />
        <div>
          <h1>I design the iOS apps I ship.</h1>
          <p>
            Swift, SwiftUI, SwiftData and Metal. One app live on the App
            Store, one open-source CAD app in progress.
          </p>
        </div>
      </section>

      <Link className="tile tile-soapwiz bento-soapwiz reveal" href="/work/soapwiz">
        <div className="tile-text">
          <span className="badge">Live on the App Store</span>
          <h2>Soapwiz</h2>
          <p>Inventory, lye-calculating recipes and costed batches for soap makers.</p>
          <span className="tile-more">Case study →</span>
        </div>
        <DeviceFrame
          src="/images/soapwiz/inventory.png"
          alt="Soapwiz inventory screen listing soap-making ingredients and stock"
        />
      </Link>

      <Link className="tile tile-modlr bento-modlr reveal" href="/work/modlr3d">
        <div className="tile-head">
          <h2>Modlr3D</h2>
          <span className="tile-label">Open source · iPad · iPhone · Mac</span>
        </div>
        <DeviceFrame alt="Modlr3D on iPad" tablet />
        <p>CAD with a custom Metal renderer and an assistant for Claude, ChatGPT and Gemini.</p>
      </Link>

      <div className="tile bento-small reveal">
        <span className="tile-label">macOS</span>
        <h2>Locktone</h2>
        <p>
          Music controls on the Mac Lock Screen. Built on work by{" "}
          <a href={LOCKTONE_CREDIT_URL}>aNasiusA</a>.
        </p>
      </div>

      <div className="tile bento-small reveal">
        <span className="tile-label">Side project</span>
        <h2>Music Inbox</h2>
      </div>

      <div className="tile bento-small reveal">
        <span className="tile-label">Now</span>
        <p className="big-line">Portugal · open to remote iOS roles</p>
      </div>

      <div className="tile bento-small reveal">
        <span className="tile-label">Off screen</span>
        <p>Permaculture garden, chess, 80s synths, yoga.</p>
      </div>
    </div>
  );
}
