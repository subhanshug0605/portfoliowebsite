"use client";

import { useState } from "react";

const fields = [
  { label: "Gemstone", choices: [["amethyst", "Amethyst"], ["aquamarine", "Aquamarine"], ["peridot", "Peridot"], ["pinksapphire", "Pink sapphire"], ["rawsapphire", "Raw sapphire"], ["ruby", "Ruby"]] },
  { label: "Language", choices: [["EN", "English"], ["FR", "French"], ["ES", "Spanish"]] },
  { label: "Format", choices: [["16x9", "Landscape · 16:9"], ["4x5", "Feed · 4:5"], ["9x16", "Vertical · 9:16"]] },
  { label: "Opening", choices: [["0", "Product reveal"], ["1", "Macro pullback"], ["2", "Typography reveal"]] },
];

export function RabenaProofs() {
  const [selection, setSelection] = useState(["ruby", "EN", "16x9", "0"]);
  const description = fields.map((field, i) => field.choices.find(([key]) => key === selection[i])?.[1]).join(", ");
  return (
    <div className="rabena-proofs">
      <div className="rabena-filters">
        {fields.map((field, i) => <label key={field.label}>{field.label}
          <select value={selection[i]} onChange={event => setSelection(selection.map((value, j) => j === i ? event.target.value : value))}>
            {field.choices.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </label>)}
      </div>
      <img src={`/work/rabena/adaptive/variants/${selection.join("-")}.webp`} alt={description} loading="lazy" />
    </div>
  );
}
