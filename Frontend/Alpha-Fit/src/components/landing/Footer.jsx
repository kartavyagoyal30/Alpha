import { DumbbellIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="bg-black py-16 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl text-center">
        <div className="flex items-center justify-center gap-3 mb-8">
          <DumbbellIcon className="w-8 h-8 text-rose-500" />
          <span className="text-2xl font-black italic text-white uppercase tracking-tighter">
            AlphaFit
          </span>
        </div>

        <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.5em]">
          © {new Date().getFullYear()} ALPHAFIT LABORATORY. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}