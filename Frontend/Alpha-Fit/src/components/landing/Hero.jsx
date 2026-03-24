import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-rose-900/20 to-transparent pointer-events-none" />
      <div className="absolute -left-20 top-1/4 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 max-w-7xl grid lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-7">
          <div className="inline-block px-4 py-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-400 text-[10px] font-black uppercase tracking-[0.3em] mb-8">
            Beyond Ordinary Performance
          </div>

          <h1 className="text-6xl md:text-8xl xl:text-9xl font-black text-white leading-[0.85] tracking-tighter uppercase mb-8 italic">
            Forge <br /> <span className="text-transparent stroke-text">Greatness</span>
          </h1>

          <p className="text-lg md:text-xl text-white/50 max-w-xl mb-12 leading-relaxed">
            The only AI-powered ecosystem designed to push you past your limits.
          </p>

          <Link to="/signup" className="bg-rose-600 text-white px-10 py-5 font-black uppercase tracking-widest">
            Get Started Free
          </Link>
        </div>
      </div>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 2px rgba(255,255,255,0.3);
        }
      `}</style>
    </section>
  );
}