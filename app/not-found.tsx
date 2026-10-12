import Link from "next/link";
export default function NotFound() {
  return (
    <section className="grid min-h-[65vh] place-items-center bg-black px-6 text-center text-white">
      <div><p className="eyebrow text-[#ff4a50]">404 / route not found</p><h1 className="display mt-5 text-7xl">This path needs a new plan.</h1><p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/55">Return home or schedule an inspection request.</p><div className="mt-8 flex justify-center gap-3"><Link href="/" className="btn-secondary">Home</Link><Link href="/schedule-inspection" className="btn-primary">Schedule inspection</Link></div></div>
    </section>
  );
}
