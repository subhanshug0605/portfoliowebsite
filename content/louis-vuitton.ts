import type { Project } from "./projects";

const cover = {
  src: "https://media.contra.com/video/upload/so_42,q_auto,w_1600/xjfyl55q7fgl4533yttn.jpg",
  width: 1600,
  height: 907,
  alt: "A model in a green coat carries a monogrammed Louis Vuitton bag through a spotlight.",
};

export const louisVuittonProject = {
  slug: "louis-vuitton-spec-ad",
  title: "Louis Vuitton",
  subtitle: "AI Video Pipeline",
  client: "",
  industry: "Fashion & Apparel",
  format: "AI-generated product film",
  categories: ["Motion", "AI"],
  kind: "self-initiated",
  cardDescription: "An AI-generated handbag film built around consistent lighting, materials and styling across shots.",
  overview: "This self-initiated spec ad tested an AI video workflow for a Louis Vuitton handbag. The film went from storyboard to finished edit without a camera, crew or physical product.",
  challenge: "The bag had to stay recognisable between clips, with consistent orientation, controlled lighting and convincing materials. The goal was agency-style product photography and a workflow that could carry the same subject across generated shots.",
  cover,
  film: {
    kind: "video",
    src: "https://media.contra.com/video/upload/fl_progressive/q_auto%3Abest%2Cw_2000/xjfyl55q7fgl4533yttn.mp4",
    poster: cover.src,
    width: cover.width,
    height: cover.height,
    alt: "Louis Vuitton handbag spec ad",
  },
  gallery: [
    {
      src: "https://media.contra.com/image/upload/fl_progressive/c_limit%2Cq_auto%3Abest%2Cw_2100/qdfae6jahtcjgowzw9j5.webp",
      width: 2100,
      height: 1575,
      alt: "Louis Vuitton bag reference sheet showing side, top, bottom, front and back views.",
    },
    {
      src: "https://media.contra.com/image/upload/fl_progressive/c_limit%2Cq_auto%3Abest%2Cw_2100/ygptojmdtfa9tud63ukd.webp",
      width: 2100,
      height: 1575,
      alt: "Styling reference sheet of the model in a green coat, white suit and black hat from five angles.",
    },
  ],
  credits: [
    ["Gen AI / Motion Design", "Subhanshu Gajbhiye"],
    ["AI Creative Technologist / Producer", "Pratham"],
  ],
  process: [
    { title: "Shot planning", text: "Storyboard macro texture reveals, slow product orbits, material close-ups and luxury lifestyle frames before generation." },
    { title: "Asset generation", text: "Use the reference sheets to establish how the bag’s materials respond to light." },
    { title: "Clip generation", text: "Feed previous clip context into the next generation and limit motion for subtle product moves." },
    { title: "Edit and finish", text: "Upscale the raw clips, then assemble, grade, speed-ramp and add sound in After Effects." },
  ],
} satisfies Project;

export const louisVuittonCaseStudy = {
  subject: "Louis Vuitton handbag",
  listedDeliverable: "15–30 second spec commercial",
  filmDuration: "0:58",
  creatorUrl: "https://contra.com/pratham_jgjuzw81",
  sourceUrl: "https://contra.com/p/YQkkLOlF-louis-vuitton-spec-ad-ai-video-pipeline",
  completedWorkUrl: "https://drive.google.com/file/d/1mFGCxHXoxcEz8u1sQaC2VcJy4Qt2rJkp/view?usp=drive_link",
  published: { iso: "2026-11-20", label: "20 November 2026" },
  sourceSnapshot: { views: 2, likes: 0 },
  pipeline: [
    { stage: "Reference sheets", tool: "Qwen Image 2.1", purpose: "Create character, product and styling references under studio lighting." },
    { stage: "Video generation", tool: "Minimax H3 via ComfyUI", purpose: "Generate the base-resolution clips." },
    { stage: "Workflow orchestration", tool: "Custom ComfyUI workflows", purpose: "Connect image-to-video, context retention and upscaling." },
    { stage: "Shot continuity", tool: "Custom ComfyUI workflows", purpose: "Carry seeds and latent data between clips to preserve bag orientation and lighting." },
    { stage: "Upscaling", tool: "SeedVR2 and H3 latent upscaling", purpose: "Restore fine detail and keep it stable across frames." },
    { stage: "Post-production", tool: "Adobe After Effects", purpose: "Assemble the final cut, grade colour, retime footage and design sound." },
  ],
  results: [
    "Completed the spec film without a physical shoot or inventory.",
    "Demonstrated a repeatable subject-continuity workflow for potential brand and agency overflow work.",
    "Documented the workflow from ideation through generation, upscaling and editorial.",
  ],
  tags: ["AI Artist", "AI Engineer", "AI Video Producer", "ComfyUI", "FLUX.1", "Stable Diffusion", "Fashion & Apparel"],
};
