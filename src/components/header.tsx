import Image from "next/image";
import Link from "next/link";
import { getAppLinks } from "@/components/get-app";
import { MobileMenu } from "@/components/mobile-menu";

const links = [
  { label: "How it works", href: "/#day" },
  { label: "Dens", href: "/#dens" },
  { label: "Challenges", href: "/#challenges" },
  { label: "Levels", href: "/#levels" },
  { label: "Questions", href: "/#questions" },
];

export function Header() {
  const cta = getAppLinks[0];
  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-night/95">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label="DenReps home">
          <Image src="/logo/denreps-on-dark.svg" alt="" width={149} height={44} priority />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-lg px-3 py-3 text-soft hover:text-chalk">
              {link.label}
            </Link>
          ))}
          {cta && (
            <a href={cta.href} className="ml-3 rounded-xl bg-lime px-5 py-3 font-bold text-night">
              {cta.label}
            </a>
          )}
        </nav>
        <MobileMenu links={links} />
      </div>
    </header>
  );
}
