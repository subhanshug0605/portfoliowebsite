import { site } from "../content/site";
import { Icon } from "./icon";

export function ShowreelLink() {
  if (!site.reel) return null;
  return (
    <a className="button showreel-link" href="/showreel/">
      <Icon name="play" />Play showreel
    </a>
  );
}
