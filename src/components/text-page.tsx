export function TextPage({ title, intro, children }: { title: string; intro: React.ReactNode; children: React.ReactNode }) {
  return (
    <article className="pb-24">
      <div className="on-colour bg-lime text-night">
        <div className="wrap py-14 lg:py-20">
          <h1 className="title">{title}</h1>
          <p className="mt-4 max-w-[60ch] text-lg">{intro}</p>
        </div>
      </div>
      <div className="wrap">
        <div className="prose-page max-w-[70ch]">{children}</div>
      </div>
    </article>
  );
}
