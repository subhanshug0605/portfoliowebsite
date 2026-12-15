const paths = {
  work: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  person: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M4 21a8 7 0 0 1 16 0",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z M3 6l9 7 9-7",
  phone: "M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2Z",
  linkedin: "M5 9v11 M5 4v.4 M10 20V9 M10 14a5 5 0 0 1 10 0v6",
  behance: "M3 6h5a2.8 2.8 0 0 1 0 5.6H3V6Zm0 5.6h5.5a3 3 0 0 1 0 6.4H3v-6.4ZM14.5 9.5h5.5 M14 15h6.5a3.25 3.25 0 1 0-.65 2.1",
  instagram: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z M17.5 6.5v.2",
  upRight: "M5 19 19 5 M6 5h13v13",
  left: "M20 12H4m7-7-7 7 7 7",
  right: "M4 12h16m-7-7 7 7-7 7",
  education: "M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v7",
  briefcase: "M3 7h18v13H3z M8 7V4h8v3 M3 12q9 4 18 0 M12 13v3",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Z M2 12h20 M12 2q-9 10 0 20 9-10 0-20Z",
  play: "M6 4l14 8-14 8z",
  close: "M5 5l14 14M19 5 5 19",
  plus: "M4 12h16M12 4v16",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"
      fill={name === "play" ? "currentColor" : "none"} stroke="currentColor"
      strokeWidth={name === "linkedin" ? 3 : 1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
