import Image from "next/image";
import Link from "next/link";
import DeviceFrame from "@/components/DeviceFrame";

export default function Home() {
  return (
    <div className="bento">
      <Link className="tile bento-hero reveal" href="/about">
        <Image
          className="portrait"
          src="/images/daniel-portrait.jpg"
          alt="Watercolour portrait of Daniel smiling, in round glasses"
          width={144}
          height={144}
          priority
        />
        <div>
          <h1>Daniel Bastos</h1>
          <p className="hero-role">Mobile Developer, iOS</p>
          <p>
            Hi, I&apos;m Daniel. I design and build native apps for iPhone,
            iPad and Mac. I&apos;ve been shipping software since 2017: backend
            first, then years of web interfaces, and now SwiftUI. SoapWiz
            helps soap makers and is live on the App Store; Modlr3D, an
            open-source CAD app for makers, is on the way.
          </p>
        </div>
        <span className="tile-more">More about me →</span>
      </Link>

      <Link className="tile tile-soapwiz bento-soapwiz reveal" href="/work/soapwiz">
        <div className="tile-text">
          <span className="badge">Live on the App Store</span>
          <h2>SoapWiz</h2>
          <p>Inventory, lye-calculating recipes and costed batches for soap makers.</p>
          <span className="tile-more">Case study →</span>
        </div>
        <DeviceFrame
          src="/images/soapwiz/inventory.png"
          alt="SoapWiz inventory screen listing soap-making ingredients and stock"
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
        <p>Music controls on the Mac Lock Screen.</p>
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
