import { Link } from "react-router-dom";
import { CheckIcon } from "./icons";

const plans = [
  {
    name: "Rookie",
    price: "Free",
    features: ["Standard Tracking", "Community Hub"],
    featured: false,
  },
  {
    name: "Elite",
    price: "$9.99",
    features: ["AI Form Correction", "Advanced Analytics", "Pro Routines"],
    featured: true,
  },
  {
    name: "Titan",
    price: "Custom",
    features: ["Personal Coaching", "Team Dashboards"],
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 bg-black">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-24">
          <h2 className="text-6xl font-black text-white italic uppercase mb-4">
            Choose Your Level
          </h2>
          <div className="w-24 h-2 bg-rose-600 mx-auto" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`p-1 bg-linear-to-b ${
                p.featured
                  ? "from-rose-600 to-cyan-500"
                  : "from-white/10 to-transparent"
              }`}
            >
              <div className="bg-black p-10 h-full flex flex-col">
                <h3 className="text-xs font-black uppercase tracking-[0.4em] text-white/40 mb-2">
                  {p.name}
                </h3>
                <div className="text-5xl font-black text-white italic mb-10">
                  {p.price}
                </div>

                <ul className="space-y-4 mb-12 grow">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-sm font-bold text-white/70 italic uppercase"
                    >
                      <CheckIcon className="w-4 h-4 text-rose-500" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/signup"
                  className={`py-4 text-center font-black uppercase tracking-widest text-xs transition-all ${
                    p.featured
                      ? "bg-rose-600 text-white hover:bg-white hover:text-black"
                      : "border border-white/20 text-white hover:bg-white/10"
                  }`}
                >
                  Join {p.name}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}