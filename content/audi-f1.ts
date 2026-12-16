import type { Project } from "./projects";

function evidence(file: string, caption: string) {
  return { src: `/work/audi-f1/${file}`, caption };
}

export const audiF1Project: Project = {
  slug: "audi-f1-singapore-livery",
  title: "Audi F1",
  client: "",
  industry: "Motorsport",
  format: "AI Video Pipeline",
  subtitle: "AI Video Pipeline",
  year: "2026",
  kind: "candidate",
  categories: ["3D", "Motion", "AI"],
  cardDescription: "A 12-second generative AI video pipeline combining reference conditioning, image-to-video synthesis, and CG compositing.",
  cover: {
    src: "/work/audi-f1/frames.jpg",
    width: 1800,
    height: 1066,
    alt: "Three film frames show the R26’s rain light, the red depth transition and the front of the car.",
  },
  overview: "A 12-second vertical spec film exploring a generative AI video pipeline for the Audi R26 Singapore livery - moving from multi-angle reference conditioning to image-to-video synthesis and 4K neural upscaling.",
  challenge: "Maintaining strict subject and livery consistency across camera cuts is a core challenge in generative video. The pipeline needed to preserve sponsor decals, lattice geometry, and studio lighting coherence across close-ups without physical access to the car.",
  source: {
    url: "https://xenstudio.uk/ProjectDetail?slug=audi-f1-singapore-livery",
    credit: "Original film and case study by Charles Agnew at XEN Studio. R26 model by Dave Love, licensed under Creative Commons Attribution. Unofficial spec project.",
  },
  process: [
    { title: "References", text: "Audi’s launch photography established the volumetric fog, white studio cyclorama, and reflective floor. Onboard camera language from F1: The Movie informed the low-angle framing and handheld dynamics." },
    { title: "Storyboard", text: "Mapped an eight-shot vertical sequence around the parked car, pacing the edit from atmospheric stillness and engine sound design into a high-speed pass.",
      evidence: evidence("storyboard.jpg", "Pencil storyboard with framing, timings and on-screen type.") },
    { title: "Livery reference", text: "Built an eleven-view multi-angle reference sheet to lock sponsor typography and lattice geometry for subject conditioning, regenerating any frames where diffusion introduced decal drift.",
      evidence: evidence("livery.jpg", "The R26 reference sheet with front, rear, side, top and detail views.") },
    { title: "Style frames", text: "Generated ten Seedream 5.5 keyframes to lock the cool white environment, violet livery accents, and red rain light - validating decal fidelity before running image-to-video synthesis.",
      evidence: evidence("style.jpg", "Approved style frames, including start and end positions for camera moves.") },
    { title: "Previs", text: "Blocked a proxy car in Cinema 4D to validate focal lengths, camera trajectories, and shot timing before committing to generative inference.",
      evidence: evidence("previs.jpg", "Cinema 4D camera blocking above the corresponding style frames.") },
    { title: "Motion tests", text: "Ran an initial 15-second MAGI-2 generation test to validate motion coherence, then switched to per-shot image-to-video generation for tighter control over camera velocity and the rear-wing pull-back.",
      evidence: evidence("motion.mp4", "Generated shots played beside the corresponding previs.") },
    { title: "Review and regeneration", text: "Iterative shot review drove prompt and seed refinements - adjusting rain-light flicker timing, adding two onboard inserts, and regenerating nose, halo, and mirror shots to fix decal artifacts.",
      evidence: evidence("review.mp4", "Regenerated rain-light, nose-camera and sidepod shots.") },
    { title: "CG rebuild", text: "Rebuilt the eight shots in Cinema 4D and Redshift using Dave Love’s R26 model, exporting multi-pass renders and object mattes to anchor lighting and reflections alongside the generated footage.",
      evidence: evidence("redshift.mp4", "AI film beside the Cinema 4D playblast.") },
    { title: "Finishing", text: "Upscaled the generated sequences to 4K with Topaz for temporal sharpness, then composited depth-map wipes in Audi’s Progressive Red, light streaks, Audi Type, and sound in After Effects.",
      evidence: evidence("finishing.jpg", "The depth-map wipe shifting through Progressive Red.") },
    { title: "Shot comparison", text: "Side-by-side breakdown tracking each camera setup from 3D blocking and styleframe conditioning through image-to-video generation and the CG rebuild.",
      evidence: evidence("breakdown.jpg", "Shot-by-shot contact sheet across all four production stages.") },
    { title: "Final frames", text: "Final composited frames showing how typography and the red depth transition bridge the white studio shots into the onboard sequence.",
      evidence: evidence("frames.jpg", "Three stills from the final cut.") },
    { title: "Delivery", text: "Mastered at 2160 × 3840 (25 fps), with a 30 fps pass inspected at every cut to eliminate frame-blending artifacts, plus social and shareable exports." },
  ],
};
