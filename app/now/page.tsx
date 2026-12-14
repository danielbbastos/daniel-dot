import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "Now" };

export default function Now() {
  return (
    <>
      <h1 className="page-title">Right now</h1>

      <div className="now-grid">
        <div className="tile reveal">
          <span className="tile-label">Work</span>
          <p>
            I&apos;m looking for my next role:{" "}
            <strong>remote iOS work, at a small company with good energy</strong>
            , the kind of team where people have passions outside work and love
            sharing them, and where I can work across iOS engineering, design
            and product. I love travelling and meeting people around the world,
            so I&apos;m happily looking beyond Portugal&apos;s borders.
          </p>
        </div>

        <div className="tile reveal">
          <span className="tile-label">Life</span>
          <p>
            Meanwhile I&apos;m building Modlr3D, learning to synthesize music
            on my iPad, slowly getting better at chess, picking up a racket
            sport, and tending the garden. The long-term dream? A farm designed
            with permaculture, shared with good friends: a small community
            that inspires people to grow their own.
          </p>
        </div>

        <figure className="tile now-photo reveal">
          <Image
            src="/images/coast-flower.jpg"
            alt="A red canna flower over a cliffside Atlantic coastline in the Azores"
            width={800}
            height={1080}
          />
          <figcaption className="tile-label">
            Observation is always the start. Then recognize and understand the
            patterns, implement and improve. Nature is the best teacher.
          </figcaption>
        </figure>
      </div>
    </>
  );
}
