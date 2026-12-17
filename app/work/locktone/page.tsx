import type { Metadata } from "next";
import CaseStudy, { CasePoints } from "@/components/CaseStudy";
import CodeSample, { type CodeLine } from "@/components/CodeSample";

export const metadata: Metadata = {
  title: "Locktone",
  description:
    "Locktone, a Mac app that puts Spotify and Apple Music controls on the macOS Lock Screen, usable without unlocking.",
};

const FEATURES = [
  {
    title: "Controls while locked",
    text: "Artwork, title, artist and live progress, with play/pause, skip and seek that work without unlocking.",
  },
  {
    title: "One glass card",
    text: "A single Liquid Glass card on macOS 26, optionally backed by a blurred copy of the cover.",
  },
  {
    title: "Artwork that comes apart",
    text: "Click the artwork and it lifts out above the player, which gains the album line and volume. The next lock opens the way you left it.",
  },
  {
    title: "Spotify and Apple Music",
    text: "Detects which app is playing and drives it locally, with no account and no Premium. Timed lyrics are an opt-in extra.",
  },
];

const BUILD = [
  {
    title: "Private API, fenced in",
    text: "Only two files touch SkyLight. If Apple removes a symbol, Locktone falls back to a plain presenter instead of crashing.",
  },
  {
    title: "Safe by construction",
    text: "The card is a panel that can never become key, so it can't take keyboard input or the password field's focus.",
  },
  {
    title: "Lock state, belt and braces",
    text: "Fast system notifications, backed by a slow poll of public CoreGraphics state, so a missed event corrects itself.",
  },
  {
    title: "Survives display sleep",
    text: "Waking the displays rebuilds the Lock Screen and drops the card's space, so the presenter keeps re-showing it until it sticks.",
  },
  {
    title: "Providers behind a protocol",
    text: "The UI never knows which app is playing. Each provider declares what it can do, so there are never dead buttons.",
  },
  {
    title: "Checked against the real apps",
    text: "Spotify reports durations in milliseconds and can't read its own favourites over Apple Events. Tests pin both.",
  },
];

const SKYLIGHT_CODE: CodeLine[] = [
  [["/// The Lock Screen shield sits at level 300; Notification Center,", "comment"]],
  [["/// which stays interactive while locked, sits at 400.", "comment"]],
  [["init", "keyword"], "?() {"],
  ["    ", ["guard let", "keyword"], " handle = dlopen(", ["Self", "keyword"], ".frameworkPath, RTLD_NOW)"],
  ["    ", ["else", "keyword"], " { ", ["return nil", "keyword"], " }"],
  ["    ", ["// … resolve the five SLS* symbols, or return nil …", "comment"]],
  [],
  ["    connection = mainConnectionID()"],
  ["    space = spaceCreate(connection, ", ["1", "number"], ", ", ["0", "number"], ")"],
  ["    ", ["guard", "keyword"], " space != ", ["0", "number"], " ", ["else", "keyword"], " { ", ["return nil", "keyword"], " }"],
  [],
  ["    ", ["let", "keyword"], " level = spaceSetAbsoluteLevel("],
  ["        connection, space,"],
  ["        ", ["SpaceLevel", "type"], ".notificationCenterAtScreenLock.rawValue"],
  ["    )"],
  ["    ", ["guard", "keyword"], " level == ", ["0", "number"], " ", ["else", "keyword"], " { ", ["return nil", "keyword"], " }"],
  ["    showSpace()"],
  ["}"],
];

export default function Locktone() {
  return (
    <CaseStudy
      theme="locktone"
      name="Locktone"
      badge="macOS"
      tagline="Spotify and Apple Music controls on the Mac Lock Screen, usable without unlocking."
      facts={[
        { label: "Role", value: "Design & engineering" },
        { label: "Platform", value: "macOS 14 and later" },
        { label: "Stack", value: "SwiftUI, AppKit, SkyLight, Apple Events" },
        { label: "Status", value: "Working on macOS 15 and 26" },
      ]}
      sections={[
        {
          id: "overview",
          label: "Overview",
          body: (
            <p>
              Lock your Mac and the music disappears behind the password field.
              Locktone keeps it there: the track you&apos;re playing in Spotify
              or Apple Music stays on the Lock Screen as one glass card, with
              controls you can use without unlocking. The card is the whole
              interface. While the Mac is unlocked, Locktone is just a
              menu-bar item for Settings.
            </p>
          ),
        },
        {
          id: "features",
          label: "Features",
          body: <CasePoints items={FEATURES} columns={2} />,
        },
        {
          id: "build",
          label: "Build",
          body: (
            <>
              <p>
                macOS has no API for drawing on the Lock Screen. Locktone uses
                SkyLight, the private layer the window server runs on: it
                creates a space, raises it to the level Notification Center
                uses while the Mac is locked, and moves its panel in. That
                piece is unsupported, so the rest of the app is built to
                contain it and to fail quietly if it stops working.
              </p>
              <CasePoints items={BUILD} columns={3} />
              <CodeSample
                file="SkyLightBridge.swift"
                lines={SKYLIGHT_CODE}
                caption="The capability probe and the version gate in one: on a macOS where any step fails, the bridge is nil and the app falls back."
              />
            </>
          ),
        },
        {
          id: "credits",
          label: "Credits",
          body: (
            <p>
              Locktone builds on earlier Lock Screen work by aNasiusA, credited
              in the project&apos;s licence.
            </p>
          ),
        },
      ]}
      next={{ href: "/work/soapwiz", name: "SoapWiz" }}
      footnote="Locktone is a personal project · not yet released"
    />
  );
}
