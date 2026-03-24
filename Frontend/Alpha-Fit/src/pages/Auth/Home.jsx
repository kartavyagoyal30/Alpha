import Header from "../../components/landing/Header";
import Hero from "../../components/landing/Hero";
import Features from "../../components/landing/Features";
import Pricing from "../../components/landing/Pricing";
import CallToAction from "../../components/landing/CallToAction";
import Footer from "../../components/landing/Footer";

export default function Home() {
  return (
    <div className="bg-black selection:bg-rose-600 selection:text-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <Pricing />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}

// import React, { useState, useEffect } from 'react'
// import { Link } from 'react-router-dom'

// // --- DESIGN SYSTEM TOKENS ---
// // Primary: #FB7185 (Rose 400)
// // Secondary: #22D3EE (Cyan 400)
// // Base: #000000 (Pure Black)
// // Surface: #111111 (Rich Charcoal)

// /* Reusable SVG Icons with optimized Viewbox */
// const IconWrapper = ({ children, className = "w-6 h-6" }) => (
//   <span className={`${className} inline-block transition-transform duration-300 group-hover:scale-110`}>
//     {children}
//   </span>
// );

// const DumbbellIcon = (props) => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
//     <path d="m6.5 6.5 11 11M21 21-1-1M3 3 1 1m14 2 4-4m-9 18-3.5 3.5M19 11l2.5-2.5M5 13-2.5 2.5m12.5-7 3.5-3.5m-9 12-3.5 3.5" />
//   </svg>
// );

// // ... (Other icons preserved as per original logic)
// const ActivityIcon = (props) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>;
// const TrophyIcon = (props) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z" /></svg>;
// const BotIcon = (props) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2M20 14h2M15 13v2M9 13v2" /></svg>;
// const CheckIcon = (props) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" {...props}><polyline points="20 6 9 17 4 12" /></svg>;

// /* Glass Navigation Component */
// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const navLinks = [
//     { title: 'Features', href: '#features' },
//     { title: 'Testimonials', href: '#testimonials' },
//     { title: 'Pricing', href: '#pricing' },
//   ];

//   return (
//     <header className={`fixed top-0 w-full z-[100] transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 py-3' : 'bg-transparent py-5'}`}>
//       <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
//         <Link to="/" className="group flex items-center gap-3 no-underline">
//           <div className="bg-gradient-to-tr from-rose-600 to-rose-400 p-2 rounded-lg shadow-[0_0_20px_rgba(225,29,72,0.4)]">
//             <DumbbellIcon className="w-6 h-6 text-white" />
//           </div>
//           <span className="text-2xl font-black tracking-tighter text-white uppercase italic">AlphaFit</span>
//         </Link>

//         <nav className="hidden lg:flex items-center gap-12">
//           {navLinks.map((link) => (
//             <a key={link.title} href={link.href} className="text-xs font-bold uppercase tracking-widest text-white/60 hover:text-rose-400 transition-colors">
//               {link.title}
//             </a>
//           ))}
//         </nav>

//         <div className="hidden lg:flex items-center gap-6">
//           <Link to="/login" className="text-sm font-bold text-white hover:text-rose-400 transition">Log In</Link>
//           <Link to="/signup" className="bg-white text-black px-7 py-2.5 rounded-full text-sm font-black uppercase hover:bg-rose-500 hover:text-white transition-all duration-300 shadow-xl">
//             Join Now
//           </Link>
//         </div>

//         <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-white p-2">
//           <div className="w-6 h-0.5 bg-white mb-1.5"></div>
//           <div className="w-6 h-0.5 bg-white"></div>
//         </button>
//       </div>

//       {/* Mobile Drawer */}
//       <div className={`fixed inset-0 bg-black z-[110] transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} lg:hidden`}>
//         <div className="p-8">
//           <button onClick={() => setIsMenuOpen(false)} className="text-white text-4xl font-light mb-12">×</button>
//           <div className="flex flex-col gap-8">
//             {navLinks.map((link) => (
//               <a key={link.title} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-4xl font-black text-white italic uppercase">{link.title}</a>
//             ))}
//             <hr className="border-white/10 my-4" />
//             <Link to="/signup" onClick={() => setIsMenuOpen(false)} className="text-3xl font-black text-rose-500 uppercase">Sign Up</Link>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// /* Hero Section: High Impact Typography */
// const Hero = () => (
//   <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
//     {/* Decorative Background Elements */}
//     <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-rose-900/20 to-transparent pointer-events-none" />
//     <div className="absolute -left-20 top-1/4 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full" />
    
//     <div className="container mx-auto px-6 max-w-7xl grid lg:grid-cols-12 gap-12 items-center relative z-10">
//       <div className="lg:col-span-7 text-center lg:text-left">
//         <div className="inline-block px-4 py-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-400 text-[10px] font-black uppercase tracking-[0.3em] mb-8">
//           Beyond Ordinary Performance
//         </div>
//         <h1 className="text-6xl md:text-8xl xl:text-9xl font-black text-white leading-[0.85] tracking-tighter uppercase mb-8 italic">
//           Forge <br /> <span className="text-transparent stroke-text">Greatness</span>
//         </h1>
//         <p className="text-lg md:text-xl text-white/50 max-w-xl mb-12 leading-relaxed">
//           The only AI-powered ecosystem designed to push you past your limits. Smart tracking. Real results. Zero excuses.
//         </p>
//         <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
//           <Link to="/signup" className="group bg-rose-600 text-white px-10 py-5 rounded-none font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 relative overflow-hidden">
//             <span className="relative z-10">Get Started Free</span>
//             <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
//           </Link>
//           <a href="#features" className="px-10 py-5 border border-white/20 text-white font-black uppercase tracking-widest hover:bg-white/5 transition">
//             View Features
//           </a>
//         </div>
//       </div>

//       <div className="lg:col-span-5 relative hidden lg:block">
//         <div className="relative z-10 border-[12px] border-white/5 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl shadow-rose-500/10">
//           <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" alt="Athlete Training" className="w-full h-[600px] object-cover scale-110 hover:scale-100 transition-transform duration-1000" />
//         </div>
//         <div className="absolute -bottom-10 -left-10 bg-rose-600 p-8 z-20 hidden xl:block">
//           <p className="text-5xl font-black text-white italic">+1.2M</p>
//           <p className="text-[10px] font-bold uppercase tracking-widest text-white/80">Success Stories</p>
//         </div>
//       </div>
//     </div>

//     <style>{`
//       .stroke-text {
//         -webkit-text-stroke: 2px rgba(255,255,255,0.3);
//       }
//     `}</style>
//   </section>
// );

// /* Features Section: Grid-Based Performance Cards */
// const Features = () => {
//   const list = [
//     { icon: <ActivityIcon />, color: 'text-cyan-400', title: 'Live Biometrics', desc: 'Sync your wearable data for real-time performance adjustments.' },
//     { icon: <TrophyIcon />, color: 'text-rose-500', title: 'Elite Rewards', desc: 'Convert your sweat into digital currency and exclusive gear.' },
//     { icon: <BotIcon />, color: 'text-purple-500', title: 'Neural Coach', desc: 'AI form correction that learns your movement patterns.' }
//   ];

//   return (
//     <section id="features" className="py-32 bg-[#050505]">
//       <div className="container mx-auto px-6 max-w-7xl">
//         <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
//           <h2 className="text-5xl md:text-7xl font-black text-white italic uppercase leading-none">The <span className="text-rose-600">Arsenal</span></h2>
//           <p className="text-white/40 max-w-sm font-medium">Engineered for those who refuse to settle for average.</p>
//         </div>
        
//         <div className="grid md:grid-cols-3 gap-1">
//           {list.map((f, i) => (
//             <div key={i} className="group relative p-12 bg-neutral-900/30 border border-white/5 hover:bg-neutral-900/60 transition-all duration-500 overflow-hidden">
//               <div className="absolute top-0 left-0 w-1 h-0 bg-rose-600 group-hover:h-full transition-all duration-500" />
//               <div className={`${f.color} mb-8 w-12 h-12`}>{f.icon}</div>
//               <h3 className="text-2xl font-black text-white uppercase mb-4 italic tracking-tighter">{f.title}</h3>
//               <p className="text-white/50 leading-relaxed text-sm">{f.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* Pricing Section: Minimalist & Clean */
// const Pricing = () => {
//   const plans = [
//     { name: 'Rookie', price: 'Free', features: ['Standard Tracking', 'Community Hub'], featured: false },
//     { name: 'Elite', price: '$9.99', features: ['AI Form Correction', 'Advanced Analytics', 'Pro Routines'], featured: true },
//     { name: 'Titan', price: 'Custom', features: ['Personal Coaching', 'Team Dashboards'], featured: false }
//   ];

//   return (
//     <section id="pricing" className="py-32 bg-black">
//       <div className="container mx-auto px-6 max-w-7xl">
//         <div className="text-center mb-24">
//           <h2 className="text-6xl font-black text-white italic uppercase mb-4">Choose Your Level</h2>
//           <div className="w-24 h-2 bg-rose-600 mx-auto" />
//         </div>

//         <div className="grid lg:grid-cols-3 gap-8">
//           {plans.map((p) => (
//             <div key={p.name} className={`p-1 bg-gradient-to-b ${p.featured ? 'from-rose-600 to-cyan-500' : 'from-white/10 to-transparent'}`}>
//               <div className="bg-black p-10 h-full flex flex-col">
//                 <h3 className="text-xs font-black uppercase tracking-[0.4em] text-white/40 mb-2">{p.name}</h3>
//                 <div className="text-5xl font-black text-white italic mb-10">{p.price}</div>
//                 <ul className="space-y-4 mb-12 flex-grow">
//                   {p.features.map(f => (
//                     <li key={f} className="flex items-center gap-3 text-sm font-bold text-white/70 italic uppercase">
//                       <CheckIcon className="w-4 h-4 text-rose-500" /> {f}
//                     </li>
//                   ))}
//                 </ul>
//                 <Link to="/signup" className={`py-4 text-center font-black uppercase tracking-widest text-xs transition-all ${p.featured ? 'bg-rose-600 text-white hover:bg-white hover:text-black' : 'border border-white/20 text-white hover:bg-white/10'}`}>
//                   Join {p.name}
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* Call to Action & Footer */
// const CallToAction = () => (
//   <section className="py-24 bg-rose-600 relative overflow-hidden">
//     <div className="container mx-auto px-6 max-w-7xl relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
//       <h2 className="text-5xl md:text-7xl font-black text-white italic uppercase leading-none tracking-tighter">
//         Stop Training. <br /> Start <span className="text-black">Evolving.</span>
//       </h2>
//       <Link to="/signup" className="whitespace-nowrap bg-black text-white px-12 py-6 font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl">
//         Claim Your Trial
//       </Link>
//     </div>
//   </section>
// );

// const Footer = () => (
//   <footer className="bg-black py-16 border-t border-white/5">
//     <div className="container mx-auto px-6 max-w-7xl text-center">
//       <div className="flex items-center justify-center gap-3 mb-8">
//         <DumbbellIcon className="w-8 h-8 text-rose-500" />
//         <span className="text-2xl font-black italic text-white uppercase tracking-tighter">AlphaFit</span>
//       </div>
//       <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.5em]">
//         © {new Date().getFullYear()} ALPHAFIT LABORATORY. ALL RIGHTS RESERVED.
//       </p>
//     </div>
//   </footer>
// );

// export default function Home() {
//   return (
//     <div className="bg-black selection:bg-rose-600 selection:text-white">
//       <Header />
//       <main>
//         <Hero />
//         <Features />
//         {/* Testimonials preserved with same logic, just redesigned UI */}
//         <Pricing />
//         <CallToAction />
//       </main>
//       <Footer />
//     </div>
//   );
// }

// import React, { useState } from 'react'
// import { Link } from 'react-router-dom'

// /* Accent palette (via Tailwind utilities)
//    - Primary: neon coral (#ff6b6b via rose/red-400 to red-500)
//    - Secondary: electric cyan (sky/cyan-400/500)
//    - Background: rich neutral black/charcoal with subtle gradient
// */

// /* Icons */
// const DumbbellIcon = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
//        viewBox="0 0 24 24" fill="none" stroke="currentColor"
//        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
//        className={className}>
//     <path d="m6.5 6.5 11 11" /><path d="m21 21-1-1" /><path d="m3 3 1 1" />
//     <path d="m18 22 4-4" /><path d="m6 8-4 4" />
//     <path d="m19 11 2.5-2.5" /><path d="m5 13-2.5 2.5" />
//     <path d="m15 6 3.5-3.5" /><path d="m9 18-3.5 3.5" />
//   </svg>
// )

// const ActivityIcon = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
//        viewBox="0 0 24 24" fill="none" stroke="currentColor"
//        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
//        className={className}>
//     <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
//   </svg>
// )

// const TrophyIcon = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
//        viewBox="0 0 24 24" fill="none" stroke="currentColor"
//        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
//        className={className}>
//     <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
//     <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
//     <path d="M4 22h16" />
//     <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
//     <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
//     <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
//   </svg>
// )

// const BotIcon = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
//        viewBox="0 0 24 24" fill="none" stroke="currentColor"
//        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
//        className={className}>
//     <path d="M12 8V4H8" />
//     <rect width="16" height="12" x="4" y="8" rx="2" />
//     <path d="M2 14h2" /><path d="M20 14h2" />
//     <path d="M15 13v2" /><path d="M9 13v2" />
//   </svg>
// )

// const MenuIcon = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
//        viewBox="0 0 24 24" fill="none" stroke="currentColor"
//        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
//        className={className}>
//     <line x1="4" x2="20" y1="12" y2="12" />
//     <line x1="4" x2="20" y1="6" y2="6" />
//     <line x1="4" x2="20" y1="18" y2="18" />
//   </svg>
// )

// const XIcon = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
//        viewBox="0 0 24 24" fill="none" stroke="currentColor"
//        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
//        className={className}>
//     <path d="M18 6 6 18" />
//     <path d="m6 6 12 12" />
//   </svg>
// )

// const CheckIcon = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
//        viewBox="0 0 24 24" fill="none" stroke="currentColor"
//        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
//        className={className}>
//     <polyline points="20 6 9 17 4 12" />
//   </svg>
// )

// /* Header with glass nav and neon accents */
// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)

//   const navLinks = [
//     { title: 'Features', href: '#features' },
//     { title: 'Testimonials', href: '#testimonials' },
//     { title: 'Pricing', href: '#pricing' },
//   ]

//   return (
//     <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl bg-black/30">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           <div className="flex-shrink-0">
//             <Link to="/" className="flex items-center gap-2 text-xl font-semibold text-white" aria-label="AlphaFit home">
//               <span className="inline-grid place-items-center h-9 w-9 rounded-lg bg-gradient-to-br from-rose-500 to-cyan-400 shadow-[0_0_40px_-10px_rgba(56,189,248,0.6)]">
//                 <DumbbellIcon className="w-5 h-5 text-white/90" />
//               </span>
//               AlphaFit
//             </Link>
//           </div>

//           <nav className="hidden md:flex md:items-center md:gap-8">
//             {navLinks.map((link) => (
//               <a key={link.title} href={link.href}
//                  className="text-sm text-white/70 hover:text-white transition-colors">
//                 {link.title}
//               </a>
//             ))}
//           </nav>

//           <div className="hidden md:flex items-center gap-2">
//             <Link to="/login"
//                   className="px-4 py-2 text-sm font-medium rounded-full text-cyan-300 hover:text-white hover:bg-white/10 transition">
//               Log In
//             </Link>
//             <Link to="/signup"
//                   className="px-4 py-2 text-sm font-semibold rounded-full text-black bg-gradient-to-r from-rose-500 to-cyan-400 hover:from-rose-400 hover:to-cyan-300 transition shadow-[0_8px_30px_rgba(255,107,107,0.25)]">
//               Sign Up
//             </Link>
//           </div>

//           <div className="md:hidden">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="text-white/80 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 rounded"
//               aria-label="Toggle navigation menu"
//               aria-expanded={isMenuOpen}
//             >
//               {isMenuOpen ? <XIcon className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {isMenuOpen && (
//         <div className="md:hidden border-t border-white/10 bg-black/60 backdrop-blur-xl">
//           <div className="px-4 py-4 space-y-2">
//             {navLinks.map((link) => (
//               <a key={link.title} href={link.href}
//                  onClick={() => setIsMenuOpen(false)}
//                  className="block rounded-lg px-3 py-2 text-white/80 hover:text-white hover:bg-white/10">
//                 {link.title}
//               </a>
//             ))}
//             <div className="pt-2 grid grid-cols-2 gap-3">
//               <Link to="/login" onClick={() => setIsMenuOpen(false)}
//                     className="text-center rounded-full px-4 py-2 text-cyan-300 border border-cyan-400/30 hover:bg-cyan-400/10">
//                 Log In
//               </Link>
//               <Link to="/signup" onClick={() => setIsMenuOpen(false)}
//                     className="text-center rounded-full px-4 py-2 text-black bg-gradient-to-r from-rose-500 to-cyan-400">
//                 Sign Up
//               </Link>
//             </div>
//           </div>
//         </div>
//       )}
//     </header>
//   )
// }

// /* Hero: layered gradients + glass card overlay */
// const Hero = () => (
//   <section className="relative overflow-hidden">
//     {/* Background gradients */}
//     <div className="absolute inset-0 -z-10">
//       <div className="absolute inset-0 bg-gradient-to-b from-black via-neutral-950 to-black" />
//       <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full blur-3xl opacity-30 bg-rose-500" />
//       <div className="absolute -bottom-40 -right-40 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-30 bg-cyan-400" />
//       {/* Subtle noise overlay */}
//       <div className="absolute inset-0 opacity-[0.08] pointer-events-none"
//            style={{ backgroundImage: 'url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%27120%27 height=%27120%27 viewBox=%270 0 120 120%27><defs><filter id=%27n%27 x=%270%27 y=%270%27 width=%27100%25%27 height=%27100%25%27><feTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%272%27 stitchTiles=%27stitch%27/></filter></defs><rect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27 opacity=%270.04%27/></svg>")' }} />
//     </div>

//     <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="grid md:grid-cols-2 gap-10 items-center py-16 md:py-24">
//         <div className="text-center md:text-left">
//           <span className="inline-block text-xs tracking-widest uppercase text-white/60">
//             Train smarter. Recover better.
//           </span>
//           <h1 className="mt-3 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
//             Transform your <span className="bg-gradient-to-r from-rose-400 to-cyan-300 bg-clip-text text-transparent">fitness</span> journey.
//           </h1>
//           <p className="mt-5 text-base md:text-lg text-white/70 max-w-xl mx-auto md:mx-0">
//             Personalized plans, AI form guidance, and progress tracking built to keep momentum high and results visible.
//           </p>
//           <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
//             <Link
//               to="/signup"
//               className="inline-flex items-center justify-center px-6 py-3 rounded-full text-black font-semibold bg-gradient-to-r from-rose-500 to-cyan-400 hover:from-rose-400 hover:to-cyan-300 transition shadow-[0_10px_40px_rgba(56,189,248,0.25)]"
//             >
//               Get Started Free
//             </Link>
//             <a
//               href="#features"
//               className="inline-flex items-center justify-center px-6 py-3 rounded-full text-white/90 border border-white/15 hover:bg-white/10 transition"
//             >
//               Learn More
//             </a>
//           </div>
//         </div>

//         <div className="relative">
//           <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl">
//             <img
//               src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop"
//               alt="Fitness training session"
//               className="object-cover w-full h-full"
//               onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src='https://placehold.co/600x400/0f172a/ffffff?text=Fitness' }}
//             />
//             <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent" />
//           </div>
//           {/* Floating stat pill */}
//           <div className="absolute -bottom-4 left-4 md:left-8">
//             <div className="rounded-full px-4 py-2 text-xs font-medium text-white/90 bg-white/10 border border-white/15 backdrop-blur-md">
//               +1.2M workouts tracked
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   </section>
// )

// /* Features: glass tiles with neon icon accents */
// const Features = () => {
//   const featureList = [
//     {
//       icon: <ActivityIcon className="w-8 h-8 text-cyan-300" />,
//       title: "Track Progress",
//       description: "Visualize workouts, PRs, and body metrics in one place with trend insights."
//     },
//     {
//       icon: <TrophyIcon className="w-8 h-8 text-rose-300" />,
//       title: "Gamified Motivation",
//       description: "Earn badges, build streaks, and unlock challenges designed to keep you moving."
//     },
//     {
//       icon: <BotIcon className="w-8 h-8 text-violet-300" />,
//       title: "AI Guidance",
//       description: "Form cues and smart plans adapt as you improve for safer, faster results."
//     }
//   ]

//   return (
//     <section id="features" className="py-16 md:py-20 bg-gradient-to-b from-black to-neutral-950">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-4xl font-extrabold text-white">Everything to win</h2>
//           <p className="mt-3 text-white/70 max-w-2xl mx-auto">
//             Tools, coaching, and clarity—crafted for consistency and progress.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-3 gap-6">
//           {featureList.map((f, i) => (
//             <div key={i}
//                  className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 hover:bg-white/[0.07] transition shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
//               <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-white/10 border border-white/10 mb-4">
//                 {f.icon}
//               </div>
//               <h3 className="text-lg font-semibold text-white">{f.title}</h3>
//               <p className="mt-2 text-white/70">{f.description}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

// /* Testimonials: dark glass cards */
// const Testimonials = () => {
//   const testimonials = [
//     {
//       quote: "AI form tips feel like a coach in-session. I’m lifting smarter and staying injury-free.",
//       name: "Sarah J.",
//       role: "Marathon Runner",
//       avatar: "https://i.pravatar.cc/150?img=1"
//     },
//     {
//       quote: "Badges and streaks keep me coming back. Best habit-builder I’ve used.",
//       name: "Michael B.",
//       role: "Fitness Enthusiast",
//       avatar: "https://i.pravatar.cc/150?img=3"
//     },
//     {
//       quote: "Progress charts finally made my effort visible. Huge motivation boost.",
//       name: "Emily C.",
//       role: "Yoga Practitioner",
//       avatar: "https://i.pravatar.cc/150?img=5"
//     }
//   ]

//   return (
//     <section id="testimonials" className="py-16 md:py-20 bg-neutral-950">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-4xl font-extrabold text-white">What athletes say</h2>
//           <p className="mt-3 text-white/70 max-w-2xl mx-auto">Real results. Real momentum.</p>
//         </div>

//         <div className="grid lg:grid-cols-3 gap-6">
//           {testimonials.map((t, i) => (
//             <div key={i} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 flex flex-col">
//               <p className="text-white/80 italic mb-6 flex-grow">"{t.quote}"</p>
//               <div className="flex items-center mt-auto">
//                 <img
//                   src={t.avatar}
//                   alt={t.name}
//                   className="w-12 h-12 rounded-full"
//                   onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src='https://placehold.co/60x60/111827/ffffff?text=User' }}
//                 />
//                 <div className="ml-3">
//                   <p className="font-semibold text-white">{t.name}</p>
//                   <p className="text-sm text-white/60">{t.role}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

// /* Pricing: highlight “Pro” with neon gradient */
// const Pricing = () => {
//   const plans = [
//     {
//       name: 'Starter',
//       price: 'Free',
//       features: ['Basic tracking', 'Community access', 'Limited library'],
//       buttonText: 'Get Started',
//       featured: false,
//     },
//     {
//       name: 'Pro',
//       price: '$9.99',
//       priceTerm: '/ month',
//       features: ['AI guidance', 'Unlimited library', 'Advanced analytics', 'Rewards'],
//       buttonText: 'Start 14-Day Free Trial',
//       featured: true,
//     },
//     {
//       name: 'Team',
//       price: 'Contact',
//       features: ['Team dashboards', 'Corporate wellness', 'Priority support'],
//       buttonText: 'Contact Sales',
//       featured: false,
//     },
//   ]

//   return (
//     <section id="pricing" className="py-16 md:py-20 bg-gradient-to-b from-neutral-950 to-black">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-4xl font-extrabold text-white">Choose your edge</h2>
//           <p className="mt-3 text-white/70 max-w-2xl mx-auto">
//             Start free. Upgrade when ready—no commitment needed.
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-3 gap-6 items-stretch">
//           {plans.map((plan) => (
//             <div key={plan.name}
//                  className={[
//                    'rounded-2xl p-8 flex flex-col transition',
//                    plan.featured
//                      ? 'bg-gradient-to-br from-rose-500/20 via-white/5 to-cyan-400/20 border border-white/20 shadow-[0_20px_70px_rgba(56,189,248,0.25)]'
//                      : 'bg-white/5 border border-white/10'
//                  ].join(' ')}>
//               <h3 className={`text-2xl font-bold ${plan.featured ? 'text-white' : 'text-white'}`}>{plan.name}</h3>
//               <div className="mt-4 mb-6">
//                 <span className={`text-4xl font-extrabold text-white`}>{plan.price}</span>
//                 {plan.priceTerm && <span className="text-base font-medium text-white/60">{plan.priceTerm}</span>}
//               </div>
//               <ul className="space-y-3 mb-8 flex-grow">
//                 {plan.features.map((feature) => (
//                   <li key={feature} className="flex items-start text-white/80">
//                     <CheckIcon className={`flex-shrink-0 w-5 h-5 mt-0.5 mr-2 ${plan.featured ? 'text-cyan-300' : 'text-rose-300'}`} />
//                     <span>{feature}</span>
//                   </li>
//                 ))}
//               </ul>
//               <Link
//                 to="/signup"
//                 className={[
//                   'w-full text-center block px-5 py-3 rounded-full font-semibold transition-transform duration-300',
//                   plan.featured
//                     ? 'text-black bg-gradient-to-r from-rose-500 to-cyan-400 hover:scale-[1.02]'
//                     : 'text-white/90 border border-white/20 hover:bg-white/10'
//                 ].join(' ')}
//               >
//                 {plan.buttonText}
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

// /* CTA */
// const CallToAction = () => (
//   <section className="bg-black">
//     <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="relative overflow-hidden rounded-2xl my-16 p-10 text-center text-white border border-white/10 bg-gradient-to-r from-rose-500/20 via-white/5 to-cyan-400/20 backdrop-blur-md">
//         <div className="absolute -inset-x-20 -bottom-24 h-64 bg-[radial-gradient(ellipse_at_bottom,rgba(255,107,107,0.3),transparent_60%)] pointer-events-none" />
//         <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Ready to Start Your Journey?</h2>
//         <p className="text-white/80 mb-6 max-w-2xl mx-auto">
//           Thousands are training with AlphaFit. Join now and level up.
//         </p>
//         <Link
//           to="/signup"
//           className="inline-block px-8 py-3 rounded-full text-black font-semibold bg-gradient-to-r from-rose-500 to-cyan-400 hover:from-rose-400 hover:to-cyan-300 transition shadow-[0_10px_40px_rgba(255,107,107,0.25)]"
//         >
//           Sign Up for Free
//         </Link>
//       </div>
//     </div>
//   </section>
// )

// /* Footer: minimal dark */
// const Footer = () => (
//   <footer className="bg-black border-t border-white/10">
//     <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
//       <div className="flex items-center justify-center gap-2 text-white">
//         <span className="inline-grid place-items-center h-8 w-8 rounded-lg bg-gradient-to-br from-rose-500 to-cyan-400">
//           <DumbbellIcon className="w-4 h-4 text-white/90" />
//         </span>
//         <span className="font-semibold">AlphaFit</span>
//       </div>
//       <p className="text-center text-white/50 text-sm mt-4">
//         © {new Date().getFullYear()} AlphaFit. All rights reserved.
//       </p>
//     </div>
//   </footer>
// )

// export default function App() {
//   return (
//     <div className="bg-black text-white antialiased">
//       <Header />
//       <main>
//         <Hero />
//         <Features />
//         <Testimonials />
//         <Pricing />
//         <CallToAction />
//       </main>
//       <Footer />
//     </div>
//   )
// }



// // File: src/pages/Home.jsx
// // Dark • Minimal • Full-width • Images in multiple sections
// // Drop-in replacement for your existing Home page. Tailwind CSS required.

// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// /* ---------- Small inline icons (kept minimal) ---------- */
// const SimpleDumbbell = ({ className = "w-5 h-5" }) => (
//   <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
//     <rect x="1.5" y="8.5" width="3" height="7" rx="0.8" />
//     <rect x="19.5" y="8.5" width="3" height="7" rx="0.8" />
//     <rect x="6.5" y="9.5" width="11" height="5" rx="0.8" />
//   </svg>
// );

// /* ---------- Header ---------- */
// function Header() {
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     document.body.style.overflow = open ? "hidden" : "";
//     return () => { document.body.style.overflow = ""; };
//   }, [open]);

//   const links = [
//     { label: "Features", href: "#features" },
//     { label: "Testimonials", href: "#testimonials" },
//     { label: "Pricing", href: "#pricing" },
//   ];

//   return (
//     <header className="sticky top-0 z-50 bg-black/95 border-b border-gray-800">
//       <div className="container mx-auto px-4 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           <Link to="/" className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-md bg-gray-800 flex items-center justify-center border border-gray-700">
//               <SimpleDumbbell className="w-5 h-5 text-white" />
//             </div>
//             <span className="text-white font-semibold text-lg">Strongly</span>
//           </Link>

//           <nav className="hidden md:flex space-x-8">
//             {links.map((l) => (
//               <a key={l.href} href={l.href} className="text-gray-300 hover:text-white">
//                 {l.label}
//               </a>
//             ))}
//           </nav>

//           <div className="hidden md:flex items-center gap-4">
//             <Link to="/login" className="text-gray-300 hover:text-white">Log In</Link>
//             <Link to="/signup" className="px-4 py-2 rounded-full bg-white text-black font-medium hover:opacity-95">Sign Up</Link>
//           </div>

//           <button
//             className="md:hidden p-2 text-gray-300"
//             aria-label="Open menu"
//             onClick={() => setOpen(true)}
//           >
//             <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//               <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </button>
//         </div>
//       </div>

//       {/* Mobile drawer */}
//       {open && (
//         <div className="md:hidden fixed inset-0 z-40">
//           <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
//           <aside className="absolute right-0 top-0 w-80 h-full bg-black/95 border-l border-gray-800 p-6">
//             <div className="flex items-center justify-between mb-6">
//               <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
//                 <div className="w-9 h-9 rounded-md bg-gray-800 flex items-center justify-center border border-gray-700">
//                   <SimpleDumbbell className="w-4 h-4 text-white" />
//                 </div>
//                 <span className="text-white font-semibold">Strongly</span>
//               </Link>
//               <button aria-label="Close menu" onClick={() => setOpen(false)} className="text-gray-300">✕</button>
//             </div>

//             <nav className="flex flex-col gap-4">
//               {links.map((l) => (
//                 <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-gray-200 py-2 border-b border-gray-800">{l.label}</a>
//               ))}
//             </nav>

//             <div className="mt-6 flex flex-col gap-3">
//               <Link to="/login" onClick={() => setOpen(false)} className="text-gray-200">Log In</Link>
//               <Link to="/signup" onClick={() => setOpen(false)} className="px-4 py-2 rounded-full bg-white text-black font-medium text-center">Sign Up</Link>
//             </div>
//           </aside>
//         </div>
//       )}
//     </header>
//   );
// }

// /* ---------- Hero (full-width) ---------- */
// function Hero() {
//   return (
//     <section className="bg-black">
//       <div className="container mx-auto px-4 lg:px-8 py-20">
//         <div className="grid md:grid-cols-2 gap-10 items-center">
//           <div className="space-y-6">
//             <div className="inline-flex items-center gap-3 bg-gray-900 px-3 py-1 rounded-full border border-gray-800 text-sm text-gray-300 w-max">
//               <span className="font-medium text-white">New</span>
//               <span className="text-gray-400 text-xs">AI Form Correction · Personalized Plans</span>
//             </div>

//             <h1 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight">
//               Build strength. Train smarter. Stay consistent.
//             </h1>

//             <p className="text-gray-300 max-w-xl">
//               Strongly helps you track workouts, correct form, and measure progress — simple dashboards and tools to keep your training focused.
//             </p>

//             <div className="flex flex-wrap gap-4 mt-4">
//               <Link to="/signup" className="px-6 py-3 rounded-full bg-white text-black font-medium hover:shadow-sm transition">Get Started</Link>
//               <a href="#features" className="px-6 py-3 rounded-full border border-gray-700 text-gray-300 hover:bg-gray-900 transition">Learn More</a>
//             </div>

//             <div className="mt-6 flex gap-8">
//               <div>
//                 <div className="text-2xl font-bold text-white">+1.2M</div>
//                 <div className="text-sm text-gray-400">Workouts tracked</div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold text-white">150K+</div>
//                 <div className="text-sm text-gray-400">Active users</div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold text-white">4.8★</div>
//                 <div className="text-sm text-gray-400">Avg rating</div>
//               </div>
//             </div>
//           </div>

//           <div>
//             <div className="rounded-xl overflow-hidden border border-gray-800 shadow-sm transform hover:-translate-y-1 transition">
//               <div className="aspect-[4/3] bg-gray-800">
//                 <img
//                   src="https://images.unsplash.com/photo-1526403224740-1b6d2f7b7a96?q=80&w=1600&auto=format&fit=crop"
//                   alt="trainer demonstrating exercise"
//                   className="w-full h-full object-cover"
//                   onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "https://placehold.co/800x600/0b1220/ffffff?text=Fitness"; }}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------- Features (3 cards with images) ---------- */
// function Features() {
//   const items = [
//     {
//       title: "Track Progress",
//       desc: "Workout history, PRs and simple trend charts.",
//       img: "https://images.unsplash.com/photo-1594737625785-63e5f0b58330?q=80&w=800&auto=format&fit=crop"
//     },
//     {
//       title: "AI Form Guidance",
//       desc: "Subtle cues to improve technique and reduce risk.",
//       img: "https://images.unsplash.com/photo-1599058917217-34a5df8d9e1f?q=80&w=800&auto=format&fit=crop"
//     },
//     {
//       title: "Motivation Tools",
//       desc: "Streaks, badges and challenges to keep you consistent.",
//       img: "https://images.unsplash.com/photo-1517964102366-8a5d3a1a2b0a?q=80&w=800&auto=format&fit=crop"
//     }
//   ];

//   return (
//     <section id="features" className="bg-black">
//       <div className="container mx-auto px-4 lg:px-8 py-16">
//         <h2 className="text-3xl font-bold text-white text-center mb-8">Features</h2>
//         <div className="grid md:grid-cols-3 gap-6">
//           {items.map((it, idx) => (
//             <article key={idx} className="rounded-lg bg-gray-900 border border-gray-800 overflow-hidden hover:shadow-lg transform hover:-translate-y-1 transition">
//               <div className="h-44 bg-gray-800">
//                 <img
//                   src={it.img}
//                   alt={it.title}
//                   className="w-full h-full object-cover"
//                   onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "https://placehold.co/600x400/0b1220/ffffff?text=Feature"; }}
//                 />
//               </div>
//               <div className="p-5">
//                 <h3 className="text-lg font-semibold text-white">{it.title}</h3>
//                 <p className="text-gray-400 mt-2">{it.desc}</p>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------- Testimonials (grid with avatars) ---------- */
// function Testimonials() {
//   const list = [
//     { quote: "AI cues improved my squat form quickly.", name: "Sarah J.", role: "Marathon Runner", avatar: "https://i.pravatar.cc/150?img=12" },
//     { quote: "The streaks made training a habit.", name: "Michael B.", role: "Fitness Enthusiast", avatar: "https://i.pravatar.cc/150?img=32" },
//     { quote: "Charts made my progress visible and motivating.", name: "Emily C.", role: "Yoga Practitioner", avatar: "https://i.pravatar.cc/150?img=45" },
//   ];

//   return (
//     <section id="testimonials" className="bg-black">
//       <div className="container mx-auto px-4 lg:px-8 py-16">
//         <h2 className="text-3xl font-bold text-white text-center mb-8">Testimonials</h2>
//         <div className="grid md:grid-cols-3 gap-6">
//           {list.map((t, i) => (
//             <figure key={i} className="rounded-lg bg-gray-900 border border-gray-800 p-6 hover:shadow-lg transform hover:-translate-y-1 transition">
//               <blockquote className="text-gray-200 italic">“{t.quote}”</blockquote>
//               <figcaption className="mt-4 flex items-center gap-3">
//                 <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" onError={(e)=>{e.currentTarget.onerror=null; e.currentTarget.src='https://placehold.co/60x60/0b1220/ffffff?text=User'}} />
//                 <div>
//                   <div className="text-white font-semibold">{t.name}</div>
//                   <div className="text-gray-400 text-sm">{t.role}</div>
//                 </div>
//               </figcaption>
//             </figure>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------- Pricing (3 plans) ---------- */
// function Pricing() {
//   const plans = [
//     { name: "Starter", price: "Free", bullets: ["Basic tracking", "Community access"], featured: false },
//     { name: "Pro", price: "$9.99/mo", bullets: ["AI guidance", "Unlimited library", "Advanced analytics"], featured: true },
//     { name: "Team", price: "Contact", bullets: ["Team dashboards", "Priority support"], featured: false },
//   ];

//   return (
//     <section id="pricing" className="bg-black">
//       <div className="container mx-auto px-4 lg:px-8 py-16">
//         <h2 className="text-3xl font-bold text-white text-center mb-8">Pricing</h2>
//         <div className="grid md:grid-cols-3 gap-6">
//           {plans.map((p) => (
//             <div key={p.name} className={`rounded-lg p-6 border ${p.featured ? "border-gray-600 bg-gray-800" : "border-gray-800 bg-gray-900"} hover:shadow-lg transform hover:-translate-y-1 transition`}>
//               <h3 className="text-xl font-semibold text-white">{p.name}</h3>
//               <div className="mt-3 text-3xl font-extrabold text-white">{p.price}</div>
//               <ul className="mt-4 space-y-2 text-gray-300">
//                 {p.bullets.map((b) => (
//                   <li key={b} className="flex items-center gap-3">
//                     <span className="w-5 h-5 rounded-sm flex items-center justify-center bg-gray-800 text-gray-300"><svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
//                     <span>{b}</span>
//                   </li>
//                 ))}
//               </ul>
//               <Link to="/signup" className="mt-6 inline-block w-full text-center py-3 rounded-full bg-white text-black font-medium hover:opacity-95 transition">
//                 {p.featured ? "Start 14-Day Trial" : "Get Started"}
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------- Call To Action ---------- */
// function CallToAction() {
//   return (
//     <section className="bg-black">
//       <div className="container mx-auto px-4 lg:px-8 py-12">
//         <div className="rounded-lg bg-gray-900 border border-gray-800 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
//           <div>
//             <h3 className="text-2xl font-bold text-white">Ready to start? Join Strongly today.</h3>
//             <p className="text-gray-400 mt-1">Simple signup — immediate progress tracking.</p>
//           </div>
//           <div className="flex gap-4">
//             <Link to="/signup" className="px-6 py-3 rounded-full bg-white text-black font-medium hover:shadow-sm transition">Sign Up Free</Link>
//             <a href="#features" className="px-6 py-3 rounded-full border border-gray-700 text-gray-300 hover:bg-gray-900 transition">Learn More</a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------- Footer ---------- */
// function Footer() {
//   return (
//     <footer className="bg-black border-t border-gray-800">
//       <div className="container mx-auto px-4 lg:px-8 py-8 text-center text-gray-400">
//         <div className="flex items-center justify-center gap-3 mb-4">
//           <div className="w-9 h-9 rounded-md bg-gray-800 flex items-center justify-center border border-gray-700">
//             <SimpleDumbbell className="w-4 h-4 text-white" />
//           </div>
//           <div className="text-white font-semibold">Strongly</div>
//         </div>
//         <div className="text-sm">© {new Date().getFullYear()} Strongly. All rights reserved.</div>
//       </div>
//     </footer>
//   );
// }

// /* ---------- Main Export ---------- */
// export default function Home() {
//   return (
//     <div className="bg-black text-white antialiased">
//       <Header />
//       <main>
//         <Hero />
//         <Features />
//         <Testimonials />
//         <Pricing />
//         <CallToAction />
//       </main>
//       <Footer />
//     </div>
//   );
// }
