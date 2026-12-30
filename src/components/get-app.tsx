import { site } from "@/lib/site";

const button =
  "inline-flex min-h-13 items-center rounded-2xl px-6 text-base font-bold transition-transform hover:-translate-y-0.5";

export const getAppLinks = [
  { label: "Join the beta", href: site.links.beta },
  { label: "Get it for iPhone", href: site.links.appStore },
  { label: "Get it for Android", href: site.links.playStore },
].filter((link): link is { label: string; href: string } => Boolean(link.href));

/** Store and beta buttons. Until site.ts has a link, it shows the launch note instead. */
export function GetApp({ on = "dark" }: { on?: "dark" | "lime" }) {
  const main = on === "dark" ? "bg-lime text-night" : "bg-night text-chalk";

  if (getAppLinks.length === 0) {
    return (
      <p className="font-display text-lg font-bold">
        {site.launchNote}
        <span className={`block font-sans text-base font-normal ${on === "dark" ? "text-soft" : ""}`}>
          For Android and iPhone
        </span>
      </p>
    );
  }
  return (
    <div className="flex flex-wrap gap-3">
      {getAppLinks.map((link) => (
        <a key={link.label} href={link.href} className={`${button} ${main}`}>
          {link.label}
        </a>
      ))}
    </div>
  );
}
