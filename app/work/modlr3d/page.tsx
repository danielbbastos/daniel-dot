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
    image: { src: "/images/modlr3d/pushpull.webp", alt: "Offsetting the top face of a flange coupling, with a live preview and the distance beside the arrow" },
  },
  {
    title: "Parametric history",
    text: "Every edit is recorded in an editable history; change an earlier step and the model rebuilds.",
    image: { src: "/images/modlr3d/history.webp", alt: "The history panel listing the revolve, extrudes, fillet and chamfers behind the part" },
  },
  {
    title: "Sketching",
    text: "A 2D constraint solver with driving dimensions and live degree-of-freedom feedback.",
    image: { src: "/images/modlr3d/sketch-keypad.webp", alt: "A bolt-circle sketch with a diameter being typed on the dimension keypad" },
  },
  {
    title: "Drawings & exchange",
    text: "2D drawings to PDF, SVG or DXF. STEP, IGES and FreeCAD as exact solids; STL, 3MF, OBJ and USDZ with AR preview.",
    image: { src: "/images/modlr3d/drawing.webp", alt: "A drawing sheet with front, right, top and isometric views and a title block" },
  },
];

const SPEEDUPS = [
  {
    title: "Never blocks the UI",
    text: "Kernel work runs off the main thread, so letting go of a drag or committing an edit no longer freezes the app.",
  },
  {
    title: "Fluid drags",
    text: "Previews are approximate while you drag and exact the moment you stop, so dragging stays smooth on heavy parts.",
  },
  {
    title: "Re-mesh only what changed",
    text: "Faces an edit didn’t touch keep their meshes; only the new ones are tessellated again.",
  },
  {
    title: "Real edges",
    text: "A hole’s rim is picked as one B-rep edge, not hundreds of mesh segments.",
  },
  {
    title: "Leaner booleans",
    text: "Several tools are cut in one pass, and large booleans spread across the device’s cores.",
  },
  {
    title: "Meshes on demand",
    text: "The Euclid mesh is built only when an operation needs it, which made commits far quicker.",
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

const GUARD_CODE: CodeLine[] = [
  [["// A C++ catch can't see a SIGSEGV. OCC_CATCH_SIGNALS turns the fault", "comment"]],
  [["// into a Standard_Failure, so the operation is refused and the body", "comment"]],
  [["// is left as it was.", "comment"]],
  [["#define", "keyword"], " M3D_GUARDED(statusObj, what, ...) \\"],
  ["    ", ["do", "keyword"], " { \\"],
  ["        ", ["M3DSignalScope", "type"], " _signalScope; \\"],
  ["        ", ["try", "keyword"], " { \\"],
  ["            OCC_CATCH_SIGNALS \\"],
  ["            __VA_ARGS__; \\"],
  ["        } ", ["catch", "keyword"], " (", ["Standard_Failure", "type"], " &_failure) { \\"],
  ["            M3DSetStatus(statusObj, OCCTOpCodeKernelRefused, \\"],
  ["                M3DCrashMessage(what, _failure.GetMessageString())); \\"],
  ["            ", ["return", "keyword"], " ", ["nil", "keyword"], "; \\"],
  ["        } \\"],
  ["    } ", ["while", "keyword"], " (", ["0", "number"], ")"],
  [],
  ["M3D_GUARDED(status, ", ['"fillet"', "string"], ", mk.Build(progress->Start()));"],
];

const THICK_LINE_CODE: CodeLine[] = [
  [["/// Metal's line primitive is always one pixel wide, so each sketch", "comment"]],
  [["/// segment is drawn as a screen-space quad: six vertices per segment.", "comment"]],
  [["vertex", "keyword"], " ", ["UnlitOut", "type"], " vertex_thickLine(", ["uint", "type"], " vid [[vertex_id]], ", ["/* buffers */", "comment"], ") {"],
  ["    ", ["uint", "type"], " segment = vid / ", ["6u", "number"], ";"],
  ["    ", ["float2", "type"], " pick = layout[vid % ", ["6u", "number"], "];  ", ["// which end, which side", "comment"]],
  ["    ", ["// … both endpoints to clip space and screen space …", "comment"]],
  ["    ", ["float2", "type"], " dir = len > ", ["1e-6", "number"], " ? delta / len : ", ["float2", "type"], "(", ["1.0", "number"], ", ", ["0.0", "number"], ");"],
  ["    ", ["float2", "type"], " normal = ", ["float2", "type"], "(-dir.y, dir.x);"],
  [],
  ["    ", ["float4", "type"], " clip = pick.x > ", ["0.5", "number"], " ? clipB : clipA;"],
  ["    ", ["// Offset by half the stroke width, from pixels to clip units.", "comment"]],
  ["    ", ["float2", "type"], " offset = normal * pick.y * max(body.lineHalfWidthPx, ", ["0.5", "number"], ");"],
  ["    clip.xy += offset / viewport * clip.w;"],
  ["    ", ["// A sketch on a face is coplanar with it: bias it further forward.", "comment"]],
  ["    clip.z -= frame.edgeDepthBiasNDC * ", ["12.0", "number"], " * clip.w;"],
  ["    ", ["// …", "comment"]],
  ["}"],
];

const GEAR_PROMPT: CodeLine[] = [
  ["In the open Modlr design, build a verified gear train (module 2, 20° involute, 0.1 mm backlash):"],
  [],
  ["* Spur gears: 20T and 30T, 10 mm thick, meshing. Six Ø10 lightening holes in the 30T web."],
  ["* 90° drive: two 16T miter bevel gears. One sits on the 30T gear's shaft; the other stands upright on a horizontal shaft."],
  ["* Every gear: Ø8.3 bore, raised hub with an M3 set-screw hole, 0.6 mm hub-edge chamfer."],
  ["* Three Ø8 shafts with chamfered ends and a flat under each set screw."],
  [],
  ["Method:"],
  ["- Cut teeth with a patterned gap cutter. Draw each flank as one spline through involute points, with arcs at the tip and root. Subtract at most 5 cutters at a time, and check that the volume drops by exactly that many gaps each time."],
  ["- For the bevels, loft the cutter so it tapers toward the cone apex. Make the upright bevel by mirroring across the 45° plane, then rotate it half a tooth pitch."],
  ["Finish: every touching pair must have a positive gap, and `check` must pass. Use brass spurs, copper bevels and steel shafts, then take an isometric screenshot."],
];

export default function Modlr3D() {
  return (
    <CaseStudy
      theme="modlr"
      name="Modlr3D"
      badge="Open source"
      tagline="A free direct-modeling CAD app for iPad, iPhone and Apple silicon Macs. No subscription, no account, no in-app purchases."
      cta={{ href: MODLR3D_REPO_URL, label: "View on GitHub" }}
      heroImage={{
        src: "/images/modlr3d/hero-duo.webp",
        alt: "Modlr3D on a MacBook in dark mode and an iPad in light mode, editing the same flange coupling",
        width: 2400,
        height: 1258,
      }}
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
          body: (
            <p>
              A full CAD modeller for iPad, iPhone and Mac. Sketch on any plane
              or face, pull it into a solid, then fillet, shell, pattern or
              split it. Make 2D drawings with dimensions, and export a part that
              is ready to print or to open in another CAD tool. Two sample
              designs ship with it to start from.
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
                SwiftUI over a custom Metal renderer, with two geometry kernels.
                OpenCASCADE, bridged from C++, keeps every solid as an exact
                B-rep and is the source of truth: the mesh on screen and the
                mesh the Euclid library cuts are both tessellated from it, so
                what you see and what a boolean cuts never disagree. Euclid, an
                MIT-licensed mesh-CSG library, stays alongside as the mesh path
                and the fallback when OpenCASCADE can’t build a shape. Every
                operation is undoable.
              </p>
              <p>
                Making a desktop-class kernel feel quick on an iPad came down to
                measuring first, then:
              </p>
              <CasePoints items={SPEEDUPS} columns={2} />
              <CodeSample
                file="OCCTBridge.mm"
                lines={GUARD_CODE}
                caption="OpenCASCADE can still crash deep inside a fillet. Every kernel call runs under this guard, which turns the crash into an error and leaves the part, and the unsaved document, as they were."
              />
              <CodeSample
                file="Shaders.metal"
                lines={THICK_LINE_CODE}
                caption="Metal draws lines one pixel wide, a hairline on a Retina screen. Sketch strokes are widened on the GPU instead, from the same vertex buffer the line pipeline uses."
              />
            </>
          ),
        },
        {
          id: "assistant",
          label: "Assistant",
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
              <CodeSample
                file="Prompt"
                lines={GEAR_PROMPT}
                wrap
                caption="The prompt behind the recording below."
              />
              <video
                className="case-video"
                src="/images/modlr3d/assistant-gear-train.mp4"
                poster="/images/modlr3d/assistant-gear-train-poster.webp"
                width={720}
                height={540}
                autoPlay
                muted
                loop
                playsInline
                aria-label="The assistant building the gear train step by step: brass spur gears, then copper bevel gears on steel shafts"
              />
              <CodeSample file="AssistantProvider.swift" lines={PROVIDER_CODE} />
            </>
          ),
        },
      ]}
      next={{ href: "/work/locktone", name: "Locktone" }}
      footnote="Modlr3D is open source · the code is on GitHub"
    />
  );
}
