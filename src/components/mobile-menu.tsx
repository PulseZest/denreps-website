"use client";

import Link from "next/link";
import { useRef } from "react";

/** Phone menu. Opens without JavaScript; the script only closes it after a tap on a link. */
export function MobileMenu({ links }: { links: { label: string; href: string }[] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => menu.current?.removeAttribute("open");

  return (
    <details ref={menu} className="group lg:hidden">
      <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-xl border border-line px-4 font-semibold">
        <span className="group-open:hidden">Menu</span>
        <span className="hidden group-open:inline">Close</span>
      </summary>
      <nav aria-label="Main" className="absolute inset-x-0 top-full border-b border-line bg-night pb-4">
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={close} className="wrap block border-b border-line/50 py-4 text-lg">
            {link.label}
          </Link>
        ))}
      </nav>
    </details>
  );
}
