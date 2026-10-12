export function SectionHeading({ eyebrow, title, body, invert = false }: { eyebrow: string; title: string; body?: string; invert?: boolean }) {
  return (
    <div className="max-w-3xl">
      <p className={`eyebrow ${invert ? "text-[#ff4a50]" : "text-[#d71920]"}`}>{eyebrow}</p>
      <h2 className={`display mt-5 text-4xl md:text-6xl ${invert ? "text-white" : "text-black"}`}>{title}</h2>
      {body && <p className={`mt-6 max-w-2xl text-base leading-8 ${invert ? "text-white/60" : "text-black/60"}`}>{body}</p>}
    </div>
  );
}
