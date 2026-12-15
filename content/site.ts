export const site = {
  name: "Subhanshu",
  positioning: "Visual storytelling through Motion, CGI and Creative technology.",
  intro: "Subhanshu Gajbhiye works across motion design, CGI and creative technology, from product films and brand campaigns to architectural visualisation and live visuals.",
  availability: "Open to international collaboration",
  location: "",
  email: "subhanshu.g0605@gmail.com",
  mobile: "+91 91568 57644",
  socials: {
    Instagram: "https://www.instagram.com/subhanshu.visuals",
    LinkedIn: "https://www.linkedin.com/in/subhanshug0605/",
    Behance: "https://www.behance.net/subhanshu",
  },
  homeLoop: "/home-loop.mp4",
  reel: "",
  credits: [] as string[],
  journey: [
    {
      organisation: "OLIVER | The Brandtech Group",
      period: "Oct 2026 – Present",
      roles: [{ title: "Senior CGI Generalist" }],
    },
    {
      organisation: "Pixel Grid Studios",
      period: "Oct 2020 – Sep 2026 · 6 years",
      roles: [
        { title: "Creative Lead – 3D & Motion", period: "Dec 2022 – Sep 2026" },
        { title: "3D & Motion Designer", period: "Oct 2020 – Nov 2022" },
      ],
    },
    {
      organisation: "StartUp Media Pvt. Ltd.",
      period: "May 2019 – Oct 2020 · 1 year 6 months",
      roles: [
        { title: "3D & Motion Designer", period: "Jan 2020 – Oct 2020" },
        { title: "Motion Designer", period: "May 2019 – Dec 2019" },
      ],
    },
    {
      organisation: "AstronEra",
      period: "2018 – 2019",
      roles: [{ title: "Motion Graphic Designer" }],
    },
    {
      organisation: "Freelance",
      period: "2016 – 2019",
      roles: [{ title: "Motion Graphic Designer" }],
    },
  ],
  qualifications: {
    technical: [
      { group: "3D", tools: ["Cinema 4D", "Blender", "Autodesk Maya"] },
      { group: "Render Engines", tools: ["Redshift", "Cycles", "Octane", "V-Ray"] },
      { group: "Adobe", tools: ["After Effects", "Premiere Pro", "Photoshop", "Illustrator"] },
      { group: "Other Tools", tools: ["Figma", "DaVinci Resolve", "Rive", "Cavalry"] },
      { group: "Creative Technology", tools: ["Expressions", "Python", "Scripting", "Procedural workflows", "Custom tools", "ACES and colour management"] },
    ],
    languages: ["English", "Hindi", "Marathi"],
    adaptableVisualSystems: [
      "Beyond individual films, I’m interested in building visual systems and adaptable workflows that maintain creative consistency across products, campaigns and formats.",
      "I explore automation, generative AI and emerging technologies to reduce repetitive work, improve production efficiency and make more room for design and experimentation.",
    ],
    education: {
      institution: "Fergusson College, Pune",
      degree: "Bachelor of Science - Animation, Interactive Technology, Video Graphics and Special Effects",
      year: "2016 – 2019",
    },
  },
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
