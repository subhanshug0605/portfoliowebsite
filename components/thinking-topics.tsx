"use client";

import { useId, useState } from "react";
import { categories } from "../content/articles";
import { Icon } from "./icon";

export function ThinkingTopics() {
  const id = useId();
  const [active, setActive] = useState<{ title: string; pinned: boolean } | null>(null);

  return (
    <ul className="category-list"
      onPointerLeave={() => setActive(current => current?.pinned ? current : null)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setActive(null);
      }}
    >
      {categories.map(({ title, description }, index) => {
        const visible = active?.title === title;
        const panelId = `${id}-${index}`;
        return (
          <li key={title} className={visible ? "is-open" : undefined}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" && !visible) setActive({ title, pinned: false });
            }}
          >
            <h3>
              <button type="button" aria-expanded={visible} aria-controls={panelId}
                onClick={() => setActive(visible && active.pinned ? null : { title, pinned: true })}>
                {title}<Icon name="plus" />
              </button>
            </h3>
            <div className="topic-description" id={panelId} aria-hidden={!visible}>
              <p>{description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
