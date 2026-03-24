import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { DumbbellIcon } from "./icons";

const navLinks = [
  { title: "Features", href: "#features" },
  { title: "Testimonials", href: "#testimonials" },
  { title: "Pricing", href: "#pricing" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-100 transition-all duration-500 ${scrolled ? "bg-black/80 backdrop-blur-xl border-b border-white/10 py-3" : "bg-transparent py-5"}`}>
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-linear-to-tr from-rose-600 to-rose-400 p-2 rounded-lg shadow-[0_0_20px_rgba(225,29,72,0.4)]">
            <DumbbellIcon className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white uppercase italic">AlphaFit</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-12">
          {navLinks.map(link => (
            <a key={link.title} href={link.href} className="text-xs font-bold uppercase tracking-widest text-white/60 hover:text-rose-400 transition-colors">
              {link.title}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <Link to="/login" className="text-sm font-bold text-white hover:text-rose-400 transition">Log In</Link>
          <Link to="/signup" className="bg-white text-black px-7 py-2.5 rounded-full text-sm font-black uppercase hover:bg-rose-500 hover:text-white transition-all duration-300 shadow-xl">
            Join Now
          </Link>
        </div>
      </div>
    </header>
  );
}