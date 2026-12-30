import { site } from "@/lib/site";

/** Marks something that must be filled in (src/lib/site.ts) before the site goes live. */
export function ToBeAdded({ what }: { what: string }) {
  return <mark className="rounded bg-[#ffe066] px-1.5 py-0.5 font-semibold text-night">{what}: to be added</mark>;
}

export function SupportEmail() {
  return site.supportEmail ? (
    <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
  ) : (
    <ToBeAdded what="Support email" />
  );
}
