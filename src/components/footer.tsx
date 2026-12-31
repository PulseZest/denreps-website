import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "Support", href: "/support/" },
  { label: "Privacy policy", href: "/privacy/" },
  { label: "Terms of use", href: "/terms/" },
  { label: "Community rules", href: "/rules/" },
  { label: "Community guidelines", href: "/community-guidelines/" },
  { label: "Child safety", href: "/child-safety/" },
  { label: "Delete account", href: "/delete-account/" },
];

export function Footer() {
  return (
    <footer className="border-t border-line/60 bg-night">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-6 py-10">
        <Image src="/logo/denreps-on-dark.svg" alt="DenReps" width={136} height={40} />
        <nav aria-label="Footer" className="-mx-3 flex flex-wrap">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="px-3 py-3 text-soft hover:text-chalk">
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-soft">© 2026 DenReps</p>
      </div>
    </footer>
  );
}
