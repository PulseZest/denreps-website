import Image from "next/image";

/** An app screen (585 x 1266) in a simple phone body. */
export function Phone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`rounded-[2.4rem] border border-[#3a4152] bg-[#1a1d26] p-2 shadow-2xl shadow-black/50 ${className}`}>
      <Image src={src} alt={alt} width={585} height={1266} className="h-auto w-full rounded-[1.95rem]" />
    </div>
  );
}
