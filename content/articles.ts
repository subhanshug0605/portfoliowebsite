import type { Media } from "./projects";

export const categories = [
  {
    title: "Creative Thinking",
    description: "What should someone notice in the first two seconds of a film? I’m interested in how framing, light and timing guide the eye. Sometimes holding a shot a little longer tells you more about a product than another camera move.",
  },
  {
    title: "Technology & AI",
    description: "A product can look like two different objects under different lighting. I’m interested in where automated colour checks can catch inconsistencies across a set of renders, and where an artist needs to judge the material by eye.",
  },
  {
    title: "Experiments",
    description: "Take one camera move and try it three ways. Let it drift, bring it to a sudden stop, then time it to a beat. With the subject and lighting held steady, the rhythm alone can change the character of the shot.",
  },
  {
    title: "Industry Perspectives",
    description: "When a campaign moves from a widescreen film to a vertical feed, what needs to survive the crop? I’m interested in how designers and editors agree on the moments that matter before a team starts making variations.",
  },
] as const;

export type Article = {
  slug: string;
  title: string;
  date: string;
  category: (typeof categories)[number]["title"];
  intro: string;
  cover?: Media;
  body: { heading?: string; paragraphs: string[] }[];
  relatedWork?: string[];
};

export const articles: Article[] = [];
