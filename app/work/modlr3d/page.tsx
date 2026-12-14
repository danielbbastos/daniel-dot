import type { Metadata } from "next";
import CaseStudy, { CasePoints } from "@/components/CaseStudy";
import CodeSample, { type CodeLine } from "@/components/CodeSample";
import { MODLR3D_REPO_URL } from "@/lib/links";

export const metadata: Metadata = {
  title: "Modlr3D",
  description:
    "Modlr3D, a free, open-source direct-modeling CAD app for iPad, iPhone and Mac, with a custom Metal renderer and a built-in assistant for Claude, ChatGPT and Gemini.",
};

const FEATURES = [
  {
    title: "Direct modeling",
    text: "Sketch on any plane or face, pull profiles into solids, push and pull faces with automatic booleans, drag edges to fillet.",
  },
  {
    title: "Parametric history",
    text: "Every edit is recorded in an editable history; change an earlier step and the model rebuilds.",
  },
  {
    title: "Sketching",
    text: "A 2D constraint solver with driving dimensions and live degree-of-freedom feedback.",
  },
  {
    title: "Drawings & exchange",
    text: "2D drawings to PDF, SVG or DXF. STEP, IGES and FreeCAD as exact solids; STL, 3MF, OBJ and USDZ with AR preview.",
  },
];

const PROVIDER_CODE: CodeLine[] = [
  [["nonisolated enum", "keyword"], " ", ["AssistantProvider", "type"], ": ", ["String", "type"], ", ", ["CaseIterable", "type"], ", ", ["Identifiable", "type"], ", ", ["Sendable", "type"], " {"],
  ["    ", ["case", "keyword"], " anthropic, openai, google"],
  [],
  ["    ", ["/// The assistant's name, as people know it.", "comment"]],
  ["    ", ["var", "keyword"], " name: ", ["String", "type"], " {"],
  ["        ", ["switch", "keyword"], " ", ["self", "keyword"], " {"],
  ["        ", ["case", "keyword"], " .anthropic: ", ["return", "keyword"], " ", ['"Claude"', "string"]],
  ["        ", ["case", "keyword"], " .openai: ", ["return", "keyword"], " ", ['"ChatGPT"', "string"]],
  ["        ", ["case", "keyword"], " .google: ", ["return", "keyword"], " ", ['"Gemini"', "string"]],
  ["        }"],
  ["    }"],
  ["}"],
];

export default function Modlr3D() {
  return (
    <CaseStudy
      theme="modlr"
      name="Modlr3D"
      badge="Open source"
      tagline="A free direct-modeling CAD app for iPad, iPhone and Apple silicon Macs. No subscription, no account, no in-app purchases."
      cta={{ href: MODLR3D_REPO_URL, label: "View on GitHub" }}
      shots={[{ alt: "Modlr3D modeling a part on iPad", tablet: true }]}
      facts={[
        { label: "Role", value: "Design & engineering" },
        { label: "Platform", value: "iPadOS, iOS, macOS" },
        { label: "Stack", value: "SwiftUI, Metal, C++" },
        { label: "Languages", value: "7, from English to Japanese" },
      ]}
      sections={[
        {
          id: "overview",
          label: "Overview",
          title: "What it is",
          body: (
            <p>
              A full CAD modeller that runs on the iPad in your hands: sketch,
              pull it into a solid, refine it, and export a part that is ready
              to print or to hand to another CAD tool. It is free and open
              source.
            </p>
          ),
        },
        {
          id: "features",
          label: "Features",
          title: "What it does",
          body: <CasePoints items={FEATURES} columns={2} />,
        },
        {
          id: "build",
          label: "Build",
          title: "How it’s built",
          body: (
            <p>
              SwiftUI over a custom Metal renderer, with two geometry kernels
              side by side: OpenCASCADE for exact B-rep solids, bridged from
              C++, and the MIT-licensed Euclid mesh-CSG library. Every operation
              is undoable.
            </p>
          ),
        },
        {
          id: "assistant",
          label: "Assistant",
          title: "Built-in assistant",
          body: (
            <>
              <p>
                Describe a part and a model builds it in the open design, one
                undoable step at a time, on your own API key for Claude, ChatGPT
                or Gemini. The three APIs differ in everything but the idea, so
                each has its own wire format and one conversation loop runs over
                all of them. On the Mac, an opt-in MCP server lets Claude Desktop
                or ChatGPT build parts with no key at all.
              </p>
              <CodeSample file="AssistantProvider.swift" lines={PROVIDER_CODE} />
            </>
          ),
        },
      ]}
      next={{ href: "/work/soapwiz", name: "SoapWiz" }}
      footnote="Modlr3D is open source · the code is on GitHub"
    />
  );
}
