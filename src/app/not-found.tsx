import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[60vh] flex-col items-start justify-center py-20">
      <h1 className="title">This page skipped its workout</h1>
      <p className="mt-4 text-lg text-soft">The link is wrong, or the page has moved.</p>
      <Link href="/" className="mt-8 rounded-2xl bg-lime px-6 py-4 font-bold text-night">
        Go to the home page
      </Link>
    </div>
  );
}
