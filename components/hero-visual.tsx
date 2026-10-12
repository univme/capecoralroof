export function HeroVisual() {
  return (
    <div className="hero-visual" role="img" aria-label="Abstract architectural roof forms representing Southwest Florida roofing">
      <div className="absolute inset-0 grid-overlay opacity-35" />
      <div className="absolute right-[-7%] top-[4%] h-[64%] w-[78%] rotate-[-10deg] bg-[#d71920] shadow-[0_0_120px_rgba(215,25,32,.2)] [clip-path:polygon(50%_0,100%_47%,88%_61%,50%_25%,13%_62%,0_48%)]" />
      <div className="absolute right-[2%] top-[14%] h-[56%] w-[72%] rotate-[-10deg] bg-[#181818] [clip-path:polygon(50%_0,100%_47%,88%_61%,50%_25%,13%_62%,0_48%)]" />
      <div className="absolute left-[4%] top-[10%] h-20 w-20 rounded-full border border-white/20" />
      <div className="absolute left-[8%] top-[15%] h-2 w-2 rounded-full bg-[#ff343b] shadow-[0_0_20px_#d71920]" />
      <div className="absolute bottom-[12%] left-[7%] max-w-[230px] border-l-2 border-[#d71920] pl-4">
        <p className="text-[9px] font-black uppercase tracking-[0.25em] text-[#ff5157]">Network signal</p>
        <p className="mt-2 text-sm font-bold leading-6 text-white">Local requests routed by service, system, location, and urgency.</p>
      </div>
      <div className="absolute bottom-[10%] right-[6%] grid w-[46%] grid-cols-2 gap-px bg-white/10">
        {[["17+","Service areas"],["24/7","Request intake"],["RES + COM","Property types"],["FL","Built for weather"]].map(([value,label]) => (
          <div key={label} className="bg-black/80 p-4 backdrop-blur">
            <p className="text-xl font-black tracking-[-0.05em] text-white">{value}</p>
            <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.18em] text-white/45">{label}</p>
          </div>
        ))}
      </div>
      <div className="absolute right-[10%] top-[13%] flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.22em] text-white/50">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff343b]" /> Cape Coral / SWFL
      </div>
    </div>
  );
}
