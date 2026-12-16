import type { Media, Project } from "./projects";

const appId = "696413156c2420e174182e67";
const fileHost = `https://base44.app/api/apps/${appId}/files/mp/public/${appId}/`;
const imageHost = `https://media.base44.com/images/public/${appId}/`;

function image(host: string, file: string, width: number, height: number, alt: string): Media {
  return { src: host + file, width, height, alt };
}

const nexxusLandscape = image(fileHost, "863bdd479ca782b2a40cdb36792472b5_nexxus-oil-landscape.jpg", 2400, 1350, "Landscape key visual for Nexxus Promend Oil");
const doveLaunch = image(fileHost, "33612629444e203cbfb10f9bb2bbb941_dove-acti-shake-kv.jpg", 2400, 1350, "Launch key visual for Dove Acti-Shake! Volume 3-in-1 Mist");

export const doveVisuals = [
  { label: "Campaign key visual", media: doveLaunch },
];

export const doveFilm = {
  kind: "video",
  src: fileHost + "0dfb9aa217e8defa0f7852d8a2335374_dove-acti-shake-animation.mp4",
  poster: doveLaunch.src,
  width: 1920,
  height: 1080,
  alt: "Dove Acti-Shake! key visual animation",
} satisfies Media;

export const unileverSections = [
  {
    id: "nexxus",
    title: "Nexxus · Promend Oil",
    media: [
      nexxusLandscape,
      image(fileHost, "6ef46aec861f6a692d7067151d5e528d_nexxus-oil-portrait.jpg", 1343, 2400, "Portrait key visual for Nexxus Promend Oil"),
    ],
    films: [
      {
        kind: "video", src: fileHost + "06be2a6db97f63623b584f920a677653_nexxus-ai-animation-final.mp4",
        poster: nexxusLandscape.src, width: 1920, height: 1080, alt: "Nexxus Promend Oil product animation",
      },
      {
        kind: "video", src: fileHost + "19ca868c4f27667184c5dfccbeeeb4b1_nexxus-ai-animation-01.mp4",
        poster: nexxusLandscape.src, width: 1080, height: 1080, alt: "Nexxus Promend Oil square social cut",
      },
    ],
  },
  {
    id: "murad",
    title: "Murad · Generative (Image to Video)",
    media: [
      image(imageHost, "2bf2b4e65_Gemini31FlashNanoBanana2_batch_2_0004.png", 572, 1024, "Frontal close-up of a blue Murad bottle surrounded by foam"),
      image(imageHost, "82576fd82_Gemini31FlashNanoBanana2_batch_2_0003.png", 572, 1024, "Angled close-up of the Murad label and foam bubbles"),
      image(imageHost, "9e1b54dac_Gemini31FlashNanoBanana2_batch_2_0001.png", 572, 1024, "Murad bottle with its silver dispenser and a sweep of foam"),
      image(imageHost, "63323978d_Gemini31FlashNanoBanana2_batch_2_0002.png", 572, 1024, "Overhead macro of the Murad dispenser rim and bubbles"),
    ],
    loops: [
      { kind: "video", src: "/work/unilever/murad/1.mp4", poster: imageHost + "2bf2b4e65_Gemini31FlashNanoBanana2_batch_2_0004.png", width: 572, height: 1024, alt: "Murad · Generative scenario 01" },
      { kind: "video", src: "/work/unilever/murad/2.mp4", poster: imageHost + "82576fd82_Gemini31FlashNanoBanana2_batch_2_0003.png", width: 572, height: 1024, alt: "Murad · Generative scenario 02" },
      { kind: "video", src: "/work/unilever/murad/3.mp4", poster: imageHost + "9e1b54dac_Gemini31FlashNanoBanana2_batch_2_0001.png", width: 572, height: 1024, alt: "Murad · Generative scenario 03" },
      { kind: "video", src: "/work/unilever/murad/4.mp4", poster: imageHost + "63323978d_Gemini31FlashNanoBanana2_batch_2_0002.png", width: 572, height: 1024, alt: "Murad · Generative scenario 04" },
    ],
  },
] satisfies { id: string; title: string; media: Media[]; films?: (Media & { poster: string })[]; loops?: (Media & { poster: string })[] }[];

export const unileverProject = {
  slug: "unilever-beauty-wellbeing",
  title: "Unilever · Beauty & Wellbeing",
  client: "Unilever",
  industry: "Beauty & Wellbeing",
  format: "Product CGI and Motion",
  categories: ["3D", "Motion", "Social", "AI", "Key Visual"],
  year: "2026",
  kind: "commissioned",
  cardDescription: "Product CGI, key visuals and motion studies for Nexxus, Dove and Murad.",
  overview: "The work spans a Nexxus oil-pour animation, launch visuals for Dove’s Acti-Shake! mist, and generative social concepts for Murad. Across the three projects, 3D product models kept packaging accurate while AI-assisted tools supported look development and motion.",
  cover: doveLaunch,
  gallery: [doveFilm, ...unileverSections.flatMap(({ films, loops, media }) => [...(films ?? []), ...media, ...(loops ?? [])])],
} satisfies Project;
