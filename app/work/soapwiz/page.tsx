import type { Metadata } from "next";
import CaseStudy, { CasePoints } from "@/components/CaseStudy";
import CodeSample, { type CodeLine } from "@/components/CodeSample";
import { SOAPWIZ_APP_STORE_URL } from "@/lib/links";

export const metadata: Metadata = {
  title: "SoapWiz",
  description:
    "SoapWiz, an iOS app for artisan soap makers: inventory, recipes with automatic lye calculation and costed batches. Built with SwiftUI and SwiftData.",
};

const FEATURES = [
  {
    title: "Inventory",
    text: "Each purchase keeps its own price, supplier, lot and expiry, with low-stock and expiry warnings.",
  },
  {
    title: "Recipes",
    text: "Lye from saponification values, superfat, water ratio, soap properties and INS, plus real batch cost.",
  },
  {
    title: "Batches",
    text: "Deduct stock oldest-first and keep an immutable snapshot of what was used and what it cost.",
  },
];

const DECISIONS = [
  {
    title: "Simple on purpose",
    text: "Easy to start and easy to keep using. Everything the other soap apps do, without the bloat or the flashy extras. It just works.",
  },
  {
    title: "Private by design",
    text: "SoapWiz collects no data. Everything stays on your devices and syncs through your own iCloud, and recipe import runs on-device.",
  },
  {
    title: "Snapshots over live links",
    text: "A batch records what it consumed, so history stays true when recipes or prices change later.",
  },
  {
    title: "Oldest stock first",
    text: "Batches deduct from the oldest purchase, which keeps costs and expiry honest.",
  },
  {
    title: "No account",
    text: "The whole database exports to one file and imports back. Backup without a backend.",
  },
  {
    title: "Zero dependencies",
    text: "Everything is Apple frameworks, so OS updates are the only moving part.",
  },
];

const LYE_CODE: CodeLine[] = [
  [["/// Super-fat discount applied to full saponification.", "comment"]],
  [["private var", "keyword"], " superFatFactor: ", ["Double", "type"], " { ", ["1", "number"], " - superFat / ", ["100", "number"], " }"],
  [],
  [["/// The Failor method swaps the discount for a 10% excess.", "comment"]],
  [["var", "keyword"], " neededLyeFactor: ", ["Double", "type"], " {"],
  ["    cfmActive ? ", ["Self", "keyword"], ".cfmExcessLyeFactor : superFatFactor"],
  ["}"],
  [],
  [["let", "keyword"], " sap = lyeType == ", ['"KOH"', "string"], " ? kohSap : naohSap"],
  [["let", "keyword"], " lye = weight * sap * factor / (lyePurity / ", ["100", "number"], ")"],
];

export default function SoapWiz() {
  return (
    <CaseStudy
      theme="soapwiz"
      name="SoapWiz"
      tagline="An app for artisan soap makers: ingredient inventory, recipes with automatic lye calculation, and production batches with real costs."
      cta={{ href: SOAPWIZ_APP_STORE_URL, label: "Download on the App Store", appStore: true }}
      fan
      shots={[
        {
          src: "/images/soapwiz/home.jpg",
          alt: "Home: low-stock ingredients, curing batches and recipes you can make",
        },
        {
          src: "/images/soapwiz/recipe.jpg",
          alt: "Recipe: a photo of the soap, its oils and fragrance",
        },
        {
          src: "/images/soapwiz/inventory.jpg",
          alt: "Inventory: ingredients with stock levels, search and filters",
        },
        {
          src: "/images/soapwiz/properties.jpg",
          alt: "Soap properties: hardness, cleansing and conditioning against their ideal ranges",
        },
        {
          src: "/images/soapwiz/batch.jpg",
          alt: "Batch: cost, cure time and the date it's ready",
        },
        {
          src: "/images/soapwiz/import.jpg",
          alt: "Import: paste a recipe and it's read on-device",
        },
      ]}
      facts={[
        { label: "Role", value: "Design & engineering, solo" },
        { label: "Platform", value: "iPhone, iPad, Mac (soon) · iOS 18+" },
        { label: "Stack", value: "Swift, SwiftUI, SwiftData" },
        { label: "Dependencies", value: "None, Apple frameworks only" },
      ]}
      sections={[
        {
          id: "problem",
          label: "Problem",
          title: "The problem",
          body: (
            <p>
              I surveyed every soap-making app on the market and found each one
              lacking in interface, in features, or both. So I built the one I
              wanted to use.
            </p>
          ),
        },
        {
          id: "features",
          label: "Features",
          title: "What it does",
          body: <CasePoints items={FEATURES} columns={3} />,
        },
        {
          id: "build",
          label: "Build",
          title: "How it’s built",
          body: (
            <>
              <p>
                SwiftUI and SwiftData. One <code>@Observable @MainActor</code> view
                model per screen and full main-actor isolation. Tests in Swift
                Testing against in-memory containers; SwiftLint strict in CI.
              </p>
              <CodeSample file="LyeCalculator.swift" lines={LYE_CODE} />
            </>
          ),
        },
        {
          id: "decisions",
          label: "Decisions",
          title: "Decisions & trade-offs",
          body: <CasePoints items={DECISIONS} columns={2} />,
        },
      ]}
      next={{ href: "/work/modlr3d", name: "Modlr3D" }}
      footnote="SoapWiz source is private · available on request"
    />
  );
}
