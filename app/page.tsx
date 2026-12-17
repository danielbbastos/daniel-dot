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
          <div className="app-title">
            <Image className="app-icon" src="/images/soapwiz/icon.png" alt="" width={56} height={56} />
            <h2>SoapWiz</h2>
          </div>
          <span className="tile-label">iPhone · iPad · Mac coming soon</span>
          <p>Inventory, lye-calculating recipes and costed batches for soap makers.</p>
          <div className="tile-foot">
            <span className="badge">Live on the App Store</span>
            <span className="tile-more">Case study →</span>
          </div>
        </div>
        <DeviceFrame
          src="/images/soapwiz/home.jpg"
          alt="SoapWiz home screen with low-stock ingredients, curing batches and recipes you can make"
        />
      </Link>

      <Link className="tile tile-modlr bento-modlr reveal" href="/work/modlr3d">
        <div className="tile-head">
          <div className="app-title">
            <Image className="app-icon" src="/images/modlr3d/icon.png" alt="" width={56} height={56} />
            <h2>Modlr3D</h2>
          </div>
          <span className="tile-label">Open source · iPad · iPhone · Mac</span>
        </div>
        <Image
          className="tile-shot"
          src="/images/modlr3d/widget-ipad.webp"
          alt="Modlr3D on iPad in dark mode, with a flange coupling in the viewport"
          width={1600}
          height={1297}
        />
        <p>CAD with a custom Metal renderer and an assistant for Claude, ChatGPT and Gemini.</p>
      </Link>

      <Link className="tile bento-small reveal" href="/work/locktone">
        <div className="app-title">
          <Image className="app-icon" src="/images/locktone/icon.png" alt="" width={40} height={40} />
          <h2>Locktone</h2>
        </div>
        <span className="tile-label">macOS</span>
        <p>Spotify and Apple Music controls on the Lock Screen, usable without unlocking.</p>
        <span className="tile-more">Case study →</span>
      </Link>

      <div className="tile bento-small reveal">
        <div className="app-title">
          <Image className="app-icon" src="/images/music-inbox/icon.png" alt="" width={40} height={40} />
          <h2>Music Inbox</h2>
        </div>
        <span className="tile-label">Mac side project</span>
        <p>A menu-bar shortcut that files music into my library, skipping songs I already have.</p>
      </div>

      <Link className="tile bento-small reveal" href="/now">
        <span className="tile-label">Now · Dec 2026</span>
        <ul className="now-list">
          <li>Building Modlr3D&apos;s assistant</li>
          <li>Learning synthesis on iPad</li>
        </ul>
        <span className="tile-more">What I&apos;m up to →</span>
      </Link>

      <Link className="tile bento-small bento-photo reveal" href="/about">
        <Image
          src="/images/off-screen-waterfalls.webp"
          alt="Waterfalls running down a green, densely wooded volcanic cliff"
          width={1182}
          height={665}
        />
        <span className="tile-label">Off screen</span>
        <p>Permaculture designer. Chess, books, yoga, long walks.</p>
      </Link>
    </div>
  );
}
