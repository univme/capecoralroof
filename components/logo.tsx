import Link from "next/link";

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label="Cape Coral Roof home">
      <span className="relative grid h-10 w-10 place-items-center overflow-hidden bg-[#d71920]">
        <span className="absolute left-[-7px] top-[8px] h-[22px] w-[36px] -rotate-45 border-[7px] border-white border-r-0 border-b-0" />
        <span className="relative mt-2 text-[10px] font-black tracking-[-0.08em] text-white">CCR</span>
      </span>
      <span className={`leading-none ${light ? "text-white" : "text-black"}`}>
        <span className="block text-[17px] font-black tracking-[-0.04em]">CAPE CORAL</span>
        <span className="mt-0.5 block text-[11px] font-bold tracking-[0.28em] text-[#d71920]">ROOF</span>
      </span>
    </Link>
  );
}
