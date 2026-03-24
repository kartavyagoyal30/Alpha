import { Link } from "react-router-dom";

export default function CallToAction() {
  return (
    <section className="py-24 bg-rose-600 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <h2 className="text-5xl md:text-7xl font-black text-white italic uppercase leading-none tracking-tighter">
          Stop Training. <br />
          Start <span className="text-black">Evolving.</span>
        </h2>

        <Link
          to="/signup"
          className="whitespace-nowrap bg-black text-white px-12 py-6 font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl"
        >
          Claim Your Trial
        </Link>
      </div>
    </section>
  );
}