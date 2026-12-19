import { louisVuittonProject } from "./louis-vuitton";
import { unileverProject } from "./unilever";
import { audiF1Project } from "./audi-f1";
import type { ProjectCategory } from "./project-categories";

export type Media = {
  src: string;
  alt: string;
  width: number;
  height: number;
  kind?: "image" | "video";
  poster?: string;
  captions?: string;
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  cardDescription: string;
  format: string;
  categories: readonly ProjectCategory[];
  subtitle?: string;
  year?: string;
  kind: "candidate" | "commissioned" | "self-initiated";
  overview?: string;
  challenge?: string;
  approach?: string;
  contribution?: string;
  collaborators?: string[];
  process?: { title: string; text: string; evidence?: { src: string; caption: string } }[];
  source?: { url: string; credit: string };
  roles?: string[];
  focus?: string[];
  technicalExecution?: string;
  outcome?: string;
  reflection?: string;
  film?: Media;
  successMetric?: { value: string; label: string; sourceUrl: string; sourceLabel: string };
  credits?: [role: string, ...names: string[]][];
  cover: Media;
  thumbnail?: Media;
  gallery?: Media[];
  motionStory?: {
    heroClip: string;
    disciplines: string;
    credits: [role: string, ...names: string[]][];
  };
};

function touristerFrame(name: string, alt: string): Media {
  const path = `/work/american-tourister/${name}`;
  const frame = { width: 720, height: 1280, alt };
  return name.startsWith("loop-")
    ? { ...frame, src: path + ".mp4", kind: "video", poster: path + ".webp" }
    : { ...frame, src: path + ".webp" };
}

function summitFrame(name: string, alt: string): Media {
  return { src: `/work/youtube-creator-summit/${name}.jpg`, width: 1920, height: 720, alt };
}

function summitClip(name: string, alt: string, width = 1600, height = 600): Media {
  const path = `/work/youtube-creator-summit/${name}`;
  return { kind: "video", src: path + ".mp4", poster: path + ".jpg", alt, width, height };
}

export const projects: Project[] = [
  {
    slug: "tata-power-ez-homes", title: "TATA Power EZ Homes", client: "TATA Power",
    categories: ["3D", "Motion", "Pipeline"],
    cardDescription: "Five CG films show how 17 smart home products fit into everyday routines.",
    industry: "Smart Home / Technology", format: "Product Film Series", subtitle: "Visual System",
    kind: "commissioned",
    cover: { src: "/work/tata/cover.webp", width: 1920, height: 1080, alt: "A four-hour timer and airflow graphics appear over a softly lit bedroom." },
    overview: "TATA Power needed to introduce 17 EZ Homes products across five categories. The five-film series had two audiences: people exploring smart homes for the first time and retailers explaining the range in stores, online and at live events.",
    challenge: "Switches, sensors, lights, converters and touch panels share many of the same features. Repeating those features in every film would leave a basic question unanswered. When would someone use this particular product?",
    approach: "Each film opens with a moment in someone’s day. The device enters when it has a part to play. In the Light Dimmer storyboard, for instance, the sequence moves between the wall switch, the phone and the bedside lamp, connecting two ways of controlling the light to the room they change.",
    contribution: "I directed the series at Pixel Grid and handled motion design, CG compositing and editing.",
    process: [
      { title: "A clock for the story", text: "A slim timeline places each scene within the day. Morning routines, evening lighting and night-time security each have a place on the same clock, so the film can move between them without pausing for an explanation." },
      { title: "Showing a schedule in motion", text: "A scheduled action can be hard to recognise from a shot of a room. The motion graphics trace the action over time so viewers can connect a change in the home to the schedule behind it." },
      { title: "Two ways to read a product title", text: "The compact title pairs a product name with feature icons. The expanded version gives each icon a line of detail, such as the detection range of a motion sensor. The same visual system supports a quick glance and a closer read across retail and digital screens." },
    ],
    collaborators: [
      "Agency - Minority", "Creative studio - Pixel Grid Studios",
      "Creative direction, motion design, CG compositing and editing - Subhanshu Gajbhiye",
      "Storyboards - Dwarkesh Bodana and Krishna Kothari",
      "3D generalists - Akash Sawant, Aditya Mengulkar and Viswanathan",
      "Lead designer - Shrishti Chavan", "2D and illustrations - Pratiksha Nighot",
    ],
  },
  {
    slug: "springhealth", title: "Spring Health", client: "Spring Health",
    categories: ["3D", "Motion", "Branding"],
    cardDescription: "Leaf shapes and soft typography introduce Spring Health’s new identity, moving from 3D animation into live footage.",
    industry: "Mental Health", format: "Brand Reveal", year: "2023",
    kind: "candidate",
    overview: "I worked on 3D and motion design for the film introducing Spring Health’s new global identity.",
    roles: ["3D Generalist", "Motion Designer"],
    cover: { src: "/work/springhealth/archive-03.avif", width: 1920, height: 1080, alt: "The Spring Health leaf mark in a sunlit garden." },
  },
  {
    slug: "youtube-creator-summit", title: "YouTube Creator Summit 2026", client: "YouTube",
    categories: ["3D", "Motion", "AI"],
    cardDescription: "Projection mapping at Raffles Udaipur celebrating India's creators and the opportunities their work opens up.",
    industry: "Live Events", format: "Projection Mapping", kind: "commissioned",
    overview: "In November 2026, the YouTube Creator Summit brought 100 of India’s leading creators together with YouTube India’s leadership at Raffles Udaipur. Under the theme ‘Cut to the Future’, the summit explored how creators shape culture, build businesses and find new audiences.",
    approach: "For the evening celebrations, we developed projection mapping content for the hotel's façade. The film celebrates the journey from making and sharing a video to building a community, and the opportunities that follow.",
    challenge: "The building itself defined the composition. The central dome and columns became fixed points in the frame, while the two wings gave us space to tell parallel stories. Motion, 3D and AI-generated footage had to work within that architectural structure.",
    source: { url: "https://in.eventfaqs.com/2026/11/25/communique-india-creates-an-island-of-culture-for-youtube-creator-summit-2026-in-udaipur/", credit: "Event coverage · EVENTFAQS" },
    roles: ["Motion Designer", "Editor", "3D Generalist"],
    film: summitClip("film", "YouTube Creator Summit film", 1920, 720),
    cover: summitClip("reveal", "Red outlines reveal the dome, columns and stage curtains"),
    thumbnail: { src: "/work/youtube-creator-summit/thumbnail2.jpg", alt: "YouTube Creator Summit visuals projected onto the building at night", width: 1280, height: 853 },
    gallery: [
      summitFrame("outline", "Red outlines establish the silhouette of the building"),
      summitFrame("light", "Light picks out the central dome and columns"),
      summitFrame("stage", "Curved balconies frame the two stages"),
      summitClip("blocking", "A moving clay view of the Summit stage from the Blender scene", 1280, 480),
      summitClip("curtains", "Two puppets pull back the curtains to reveal the stage"),
      summitClip("creator-story", "The demonstration and the filming shown together"),
      summitClip("left", "A woman folds fabric at her table", 960, 540),
      summitClip("right", "A creator films the demonstration on a phone", 960, 540),
      summitClip("actions", "The right wing transitions from a performance to YouTube’s share, like and subscribe controls"),
      summitClip("counter", "A strip of images winds across the façade before the counters roll"),
      summitClip("closing", "The puppets return as the façade fades to a red outline"),
      { src: "/work/youtube-creator-summit/thumbnail2.jpg", alt: "The projection show on the Raffles Udaipur façade at night", width: 1280, height: 853 },
    ],
    credits: [
      ["Studio", "Blink Studios"],
      ["Creative Producer", "Harsh Patel"],
      ["Motion Design", "Subhanshu Gajbhiye"],
      ["Editor", "Subhanshu Gajbhiye"],
      ["3D Generalist", "Subhanshu Gajbhiye", "Akshay", "Gururaj Bilagi"],
      ["Project Manager", "Pratyaksh Dutta"],
    ],
  },
  {
    slug: "american-tourister", title: "American Tourister", client: "American Tourister",
    categories: ["3D", "Motion", "Social"],
    successMetric: {
      value: "22.4M",
      label: "Instagram views",
      sourceUrl: "https://www.instagram.com/reels/CtovxajsMkE/",
      sourceLabel: "Watch the original reel",
    },
    cardDescription: "Kyra travels from Paris to Venice with a mint suitcase that doubles as a tea table.",
    credits: [
      ["Studio", "Lucid Mountain"],
      ["Creative Director", "Subhanshu Gajbhiye"],
      ["3D Generalist", "Ashish Bisht", "Akash Sawant", "Subhanshu Gajbhiye"],
      ["Compositor", "Subhanshu Gajbhiye"],
      ["Editor", "Roshan Wajela"],
    ],
    industry: "Lifestyle / Consumer Brand", format: "Campaign Film",
    kind: "commissioned",
    overview: "In Born to Cross Boundaries, virtual influencer Kyra takes American Tourister luggage on a trip through a parallel world, from the streets of Paris to a sky full of hot-air balloons.",
    roles: ["Creative Director", "Animator", "Compositor"],
    approach: "I directed, animated and composited the film. With each cut, Kyra changes her surroundings or her look. The luggage ties the scenes together. In Venice, a mint suitcase sits at her feet in a gondola. Later, it doubles as a tea table.",
    cover: { src: "/work/american-tourister/campaign.webp", width: 2160, height: 1280, alt: "Kyra outside a café, in a hot-air balloon and in a tea room." },
    film: { kind: "video", src: "/work/american-tourister/film.mp4", width: 720, height: 1280, poster: "/work/american-tourister/5.webp", alt: "American Tourister - Born to Cross Boundaries" },
    gallery: [
      touristerFrame("still-1", "Kyra in a red dress beside a turquoise suitcase outside a café."),
      touristerFrame("still-2", "Kyra checking her phone among stone columns."),
      touristerFrame("still-3", "Kyra wearing a blue backpack above a valley of hot-air balloons."),
      touristerFrame("loop-1", "Kyra runs through a rapid sequence of changing locations."),
      touristerFrame("loop-2", "Kyra and her suitcase in front of the Eiffel Tower."),
      touristerFrame("loop-3", "Kyra glides under a bridge in a Venetian gondola."),
      touristerFrame("still-4", "Kyra resting with her suitcase on pink steps."),
      touristerFrame("still-5", "A teapot rests on a mint suitcase beside Kyra."),
      touristerFrame("still-6", "Kyra wearing sunglasses in the back seat of a car."),
    ],
  },
  louisVuittonProject,
  unileverProject,
  audiF1Project,
  {
    slug: "realme-narzo", title: "realme Narzo 60 Pro", client: "realme",
    categories: ["3D", "Key Visual"],
    cardDescription: "Close-ups with Kyra highlight the circular camera housing and the phone’s orange and black finishes.",
    industry: "Consumer Technology", format: "Product Launch KV",
    kind: "candidate",
    overview: "For the realme Narzo 60 Pro launch, the brief was to make the back of the phone the focal point in a series of close-ups with virtual influencer Kyra.",
    challenge: "The orange leather shared its colour with almost everything in the landscape. The black phone stood out easily, but its circular camera housing could disappear into the dark back panel.",
    roles: ["3D Layout", "Lighting", "Rendering", "Compositing"],
    technicalExecution: "I used ACES to keep colour consistent from 3D rendering through compositing. This helped me preserve the orange leather’s hue and the subtle highlights on the glossy black finish as I matched the phone to the warm light of the landscape.",
    cover: { src: "/work/realme/narzo-1.webp", width: 1920, height: 1080, alt: "Kyra holds the orange Narzo 60 Pro above her eyes against a copper sky." },
    gallery: [
      { src: "/work/realme/narzo-2.webp", width: 1920, height: 1080, alt: "Kyra holds the glossy black phone towards the camera, revealing the circular camera housing." },
      { src: "/work/realme/narzo-3.webp", width: 1920, height: 1080, alt: "Kyra shields her eyes from the sun with the orange phone in her other hand against a rocky landscape." },
    ],
  },
  {
    slug: "rabena", title: "Rabena Gemstones", client: "Rabena",
    categories: ["3D", "Motion", "Social", "Pipeline"],
    cardDescription: "Six gemstone rotations adapt to different languages, openings and social formats in After Effects.",
    industry: "Gemstones", format: "Product CGI and Motion Systems", subtitle: "Adaptive Visual System",
    kind: "candidate",
    overview: "A retrospective After Effects study adapting Rabena’s original gemstone catalogue across products, languages and social formats.",
    focus: ["Organic Form", "Refraction", "Surface Texture"],
    challenge: "A pear-cut ruby catches the light in sharp flashes. On an amethyst cluster, dozens of smaller faces catch it at once. The challenge was to keep the depth of colour in each stone while letting those differences come through as it turned.",
    technicalExecution: "The two sapphires show the difference most clearly. On the pink sapphire, a highlight travels along the polished edge, then disappears as the next facet turns into view. On the rough blue sapphire, light breaks up across the uneven surface and reveals layers of blue beneath it.",
    cover: { src: "/work/rabena/collection-card.webp", width: 1599, height: 984, alt: "An arrangement of polished and rough gemstones casting coloured light across a pale surface." },
    gallery: [
      ["amethyst", "Amethyst"], ["ruby", "Ruby"], ["aquamarine", "Aquamarine"],
      ["rawsapphire", "Blue Sapphire"], ["pinksapphire", "Pink Sapphire"], ["peridot", "Peridot"],
    ].map(([file, name]) => ({
      kind: "video" as const, src: `/work/rabena/white-bg/${file}.mp4`, poster: `/work/rabena/white-bg/${file}.webp`,
      alt: name, width: 864, height: 1080,
    })),
  },
  {
    slug: "meea-2026", title: "Middle East Event Awards 2026", client: "Middle East Event Awards",
    categories: ["Motion", "Pipeline"],
    cardDescription: "Data-driven graphics bring 228 nominees across 35 award categories to eight LED screens.",
    industry: "Live Events", format: "Event Motion Design", year: "2026",
    kind: "candidate",
    overview: "I animated the foyer shortlist, stage titles, nominee and winner cards, and sponsor loops for the Middle East Event Awards in Dubai.",
    roles: ["Motion Designer"],
    cover: { src: "/work/meea/cover.webp", width: 1280, height: 720, alt: "The Best Festival of the Year category on the stage screens at Madinat Jumeirah." },
    film: { kind: "video", src: "/work/meea/show.mp4", width: 1280, height: 720, poster: "/work/meea/cover.webp", alt: "Middle East Event Awards 2026 teaser" },
    gallery: [
      ...[
        ["arts", "Best Arts and Culture Event"],
        ["music", "Best Music Event"],
        ["video", "Best Video Solution"],
        ["agency", "Best Event Agency"],
      ].map(([file, category]) => ({
        kind: "video" as const, src: `/work/meea/${file}.mp4`, poster: `/work/meea/${file}.webp`,
        width: 1440, height: 900, alt: `Foyer shortlist for ${category}`,
      })),
      ...[
        "Nominee logos appearing on the lower right screen during the roll call.",
        "The seven nominees arranged in two rows after the last name is read.",
        "The presenting sponsor, Rayqube, on the same screen during the winner reveal.",
      ].map((alt, i) => ({ src: `/work/meea/detail-${i + 1}.webp`, width: 416, height: 216, alt })),
      { src: "/work/meea/room.webp", width: 1280, height: 720, alt: "The stage seen across the tables in the ballroom." },
    ],
  },
  {
    slug: "royals", title: "Netflix | The Royals", client: "Netflix",
    categories: ["Motion"],
    cardDescription: "Animated lettering and a hand-drawn crown introduce the palace as a royal B&B.",
    thumbnail: { src: "/work/royals/thumbnail.jpg", width: 1920, height: 960, alt: "The Royal B&B Experiences lettering and hand-drawn crown over the palace at night." },
    industry: "Entertainment", format: "In-show Motion Design", kind: "commissioned",
    roles: ["Motion Design", "Animation"],
    overview: "Led motion design and animation for the in-show graphics of Netflix's The Royals, working within a visual system to bring timing, rhythm, and life to elements woven through the series.",
    approach: "The focus was on craft in motion, pacing, and movement calibrated scene by scene to keep the visual language engaging without pulling attention away from the story it was built to support.",
    motionStory: {
      heroClip: "/work/royals/palace.mp4",
      disciplines: "Motion Design / Animation",
      credits: [
        ["VFX Studio", "philmCGI"],
        ["Lead Designer", "Kanchi Kanani"],
        ["Motion GFX Studio", "Elevat Media"],
        ["Motion Designer", "Subhanshu Gajbhiye"],
      ],
    },
    cover: { src: "/work/royals/cover.jpg", width: 1920, height: 960, alt: "Chandeliers and painted arches in the Maharaja Yuvanath Wing." },
    gallery: [
      ["palace", "The Royal B&B Experiences title over the palace at night"],
      ["rooms", "Phase one room graphics over the twin beds"],
      ["countdown", "Countdown to the main launch"],
      ["polo", "Polo with the Prince"],
      ["guest", "Guest Wing title crossed out over the tiled floor"],
      ["maharaja", "Maharaja Yuvanath Wing title across the palace interiors"],
    ].map(([name, alt]) => ({
      kind: "video" as const, src: `/work/royals/${name}.mp4`,
      poster: `/work/royals/${name}.jpg`, alt, width: 1920, height: 960,
    })),
  },
  {
    slug: "mismatched", title: "Netflix | Mismatched", client: "Netflix",
    categories: ["Motion"],
    cardDescription: "The motion design follows the story that inspires the students to build their app.",
    thumbnail: { src: "/work/mismatched/thumbnail.jpg", width: 1920, height: 960, alt: "Dimple shakes hands on a $50 million deal against green Wish List graphics." },
    motionStory: {
      heroClip: "/work/mismatched/deal.mp4",
      disciplines: "Creative Direction / Animation / Design",
      credits: [
        ["VFX Studio", "philmCGI"],
        ["Motion GFX Studio", "Startup Media"],
        ["Motion GFX Supervisor", "Mayank Dhasmana"],
        ["Design & Animation", "Devina Sarawgi", "Subhanshu Gajbhiye", "Faryaan Rustomjee"],
      ],
    },
    industry: "Entertainment", format: "In-show Motion Design", kind: "commissioned",
    roles: ["Design", "Animation"],
    overview: "We were brought on to develop visual concepts and lead the show's narrative direction as pop and youth oriented for Netflix's Mismatched Season 1.",
    approach: "We created styleframes and animation sequences to best narrate the story, deliberately avoiding a single fixed visual language so the motion and design could shift and adapt across the show rather than lock into one aesthetic.",
    cover: { src: "/work/mismatched/cover.jpg", width: 1920, height: 960, alt: "Dimple in graduation robes in the Wish List sequence." },
    gallery: [
      ["deal", "Wish List - $50 million deal"],
      ["degree", "Wish List - master’s degree"],
      ["forbes", "Wish List - Dimple on the cover of Forbes"],
      ["messages", "Text messages across campus and at home"],
      ["zombie", "The Zombie Race game graphics"],
      ["map", "Illustrated map behind the presenters"],
      ["call", "Rishi’s call over Dimple’s code"],
      ["campus", "Maate calling in the courtyard"],
      ["code", "Code and heart graphics around Dimple"],
      ["rizwan", "Rizwan’s messages"],
      ["podium", "The Good Work - podium reveal"],
      ["good", "The Good Work - group collage"],
    ].map(([name, alt]) => ({
      kind: "video" as const, src: `/work/mismatched/${name}.mp4`,
      poster: `/work/mismatched/${name}.jpg`, alt, width: 1920, height: 960,
    })),
  },
];
