"use client";

import { usePathname } from "next/navigation";
import { Icon } from "./icon";

const navigation = [
  ["Work", "/work/", "work"],
  ["About", "/about/", "person"],
  ["Contact", "/contact/", "mail"],
] as const;

export function PrimaryNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Primary navigation">
      {navigation.map(([label, href, icon]) => {
        const section = href.slice(0, -1);
        const current = pathname === section || pathname === href;
        const active = current || pathname.startsWith(href);
        return <a href={href} key={href} aria-current={current ? "page" : active ? "true" : undefined}><Icon name={icon} /><span className="nav-label">{label}</span></a>;
      })}
    </nav>
  );
}
