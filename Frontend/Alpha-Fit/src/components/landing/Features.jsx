import { ActivityIcon, TrophyIcon, BotIcon } from "./icons";

const featuresList = [
  {
    icon: <ActivityIcon />,
    color: "text-cyan-400",
    title: "Live Biometrics",
    desc: "Sync your wearable data for real-time performance adjustments.",
  },
  {
    icon: <TrophyIcon />,
    color: "text-rose-500",
    title: "Elite Rewards",
    desc: "Convert your sweat into digital currency and exclusive gear.",
  },
  {
    icon: <BotIcon />,
    color: "text-purple-500",
    title: "Neural Coach",
    desc: "AI form correction that learns your movement patterns.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-32 bg-[#050505]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <h2 className="text-5xl md:text-7xl font-black text-white italic uppercase leading-none">
            The <span className="text-rose-600">Arsenal</span>
          </h2>
          <p className="text-white/40 max-w-sm font-medium">
            Engineered for those who refuse to settle for average.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-1">
          {featuresList.map((f, i) => (
            <div
              key={i}
              className="group relative p-12 bg-neutral-900/30 border border-white/5 hover:bg-neutral-900/60 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-0 bg-rose-600 group-hover:h-full transition-all duration-500" />
              <div className={`${f.color} mb-8 w-12 h-12`}>
                {f.icon}
              </div>
              <h3 className="text-2xl font-black text-white uppercase mb-4 italic tracking-tighter">
                {f.title}
              </h3>
              <p className="text-white/50 leading-relaxed text-sm">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}