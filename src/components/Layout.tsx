import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, 
  ChevronDown, 
  Phone, 
  MapPin, 
  Mail, 
  Clock,
  Facebook as FbIcon, 
  Linkedin, 
  Youtube, 
  Instagram 
} from 'lucide-react';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navLinks = [
    { 
      name: 'STORITVE', 
      href: '/storitve', 
      dropdown: [
        {
          title: 'Spletne storitve',
          items: [
            { name: 'Izdelava spletnih strani', href: '/storitve/izdelava-spletnih-strani' },
            { name: 'Izdelava spletnih trgovin', href: '/storitve/izdelava-spletnih-trgovin' },
            { name: 'Vzdrževanje spletnih strani', href: '/storitve/vzdrzevanje' }
          ]
        },
        {
          title: 'Spletni marketing',
          items: [
            { name: 'Optimizacija spletnih strani (SEO)', href: '/storitve/seo-optimizacija' },
            { name: 'Google Ads oglaševanje', href: '/storitve/google-ads' },
            { name: 'Facebook oglaševanje', href: '/storitve/facebook-oglasevanje' }
          ]
        },
        {
          title: 'Dizajn & Vsebina',
          items: [
            { name: 'Oblikovanje logotipov in CGP', href: '/storitve/logotipi' },
            { name: 'Fotografiranje in video', href: '/storitve/fotografiranje' },
            { name: 'Pisanje vsebin', href: '/storitve/tekstopisje' }
          ]
        }
      ]
    },
    { 
      name: 'CENIKI', 
      href: '/ceniki', 
      dropdown: [
        {
          title: 'Paketi',
          items: [
            { name: 'Cenik izdelave spletnih strani', href: '/ceniki' },
            { name: 'Cenik izdelave spletnih trgovin', href: '/ceniki' },
            { name: 'Cenik SEO optimizacije', href: '/ceniki' }
          ]
        }
      ]
    },
    { name: 'REFERENCE', href: '/reference' },
    { 
      name: 'BLOG', 
      href: '/blog', 
      dropdown: [
        {
          title: 'Kategorije',
          items: [
            { name: 'Vse novice', href: '/blog' },
            { name: 'SEO nasveti', href: '/blog' },
            { name: 'AI trendi', href: '/blog' }
          ]
        }
      ]
    },
  ];

  return (
    <header className="w-full bg-white/80 backdrop-blur-md z-50 sticky top-0 border-b border-slate-100">
      <div className="hidden lg:block border-b border-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Mail className="w-3 h-3 text-primary/60" />
              <span className="font-bold">info@aithena.co</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3 h-3 text-primary/60" />
              <span className="font-bold">Pon - Ned: 09:00 - 21:00</span>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-6 transition-all">
              <Link to="/vizitka" className="hover:text-primary transition-colors">Vizitka podjetja</Link>
              <Link to="/pomoc" className="hover:text-primary transition-colors pl-6 border-l border-slate-100">Pomoč</Link>
            </div>
            <div className="flex items-center gap-2 text-primary font-black bg-primary/5 px-4 py-1 rounded-full">
              <Phone className="w-3 h-3 fill-primary" />
              <span>070 743 718</span>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center">
        <div className="flex-1 lg:flex-none">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-3xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-400 font-sans">
              AIthena
            </span>
          </Link>
        </div>
        
        <div className="hidden lg:flex flex-1 justify-center gap-8">
          {navLinks.map((link) => (
            <div 
              key={link.name} 
              className="relative py-2"
              onMouseEnter={() => setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <div className="flex items-center gap-1 cursor-pointer group">
                <Link to={link.href} className="text-[12px] font-black text-slate-700 group-hover:text-primary transition-colors uppercase tracking-widest">{link.name}</Link>
                {link.dropdown && <ChevronDown className={cn("w-3 h-3 text-slate-300 transition-transform duration-300", activeDropdown === link.name && "rotate-180 text-primary")} />}
              </div>

              <AnimatePresence>
                {activeDropdown === link.name && link.dropdown && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[640px] max-w-[90vw]"
                  >
                    <div className="bg-white shadow-[0_32px_64px_-15px_rgba(0,0,0,0.15)] rounded-[2rem] border border-slate-100 p-10 grid grid-cols-3 gap-10">
                      {link.dropdown.map((section) => (
                        <div key={section.title}>
                          <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-6 border-b border-slate-50 pb-3">{section.title}</h4>
                          <ul className="space-y-4">
                            {section.items.map((item) => (
                              <li key={item.name}>
                                <Link 
                                  to={item.href} 
                                  className="text-[13px] font-bold text-slate-500 hover:text-primary transition-colors block leading-tight"
                                  onClick={() => setActiveDropdown(null)}
                                >
                                  {item.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="flex-1 lg:flex-none flex justify-end items-center gap-4">
          <Link to="/kontakt" className="hidden lg:block bg-slate-900 text-white px-6 py-3 rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-primary transition-all shadow-lg">
            KONTAKT
          </Link>
          <button className="lg:hidden text-slate-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <div className="space-y-1.5"><div className="w-6 h-0.5 bg-slate-900"></div><div className="w-6 h-0.5 bg-slate-900"></div><div className="w-6 h-0.5 bg-slate-900"></div></div>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="lg:hidden bg-white border-t border-slate-100 overflow-hidden">
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <div className="flex items-center justify-between py-2 border-b border-slate-50">
                    <Link to={link.href} className="text-lg font-black text-slate-900 uppercase tracking-tighter" onClick={() => setIsMobileMenuOpen(false)}>{link.name}</Link>
                    {link.dropdown && <ChevronDown className="w-5 h-5 text-slate-300" />}
                  </div>
                  {link.dropdown && (
                    <div className="pl-4 space-y-4 mt-4 border-l-2 border-primary/10">
                      {link.dropdown.map(section => (
                        <div key={section.title}>
                          <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-2">{section.title}</p>
                          <div className="space-y-2">
                            {section.items.map(item => (
                              <Link key={item.name} to={item.href} className="block text-sm font-bold text-slate-500 py-1" onClick={() => setIsMobileMenuOpen(false)}>{item.name}</Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link to="/kontakt" className="bg-primary text-white text-center py-4 rounded-xl font-black uppercase tracking-widest" onClick={() => setIsMobileMenuOpen(false)}>POŠLJI POVPRAŠEVANJE</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export const Footer = () => (
  <footer className="bg-slate-950 text-white pt-32 pb-12 relative overflow-hidden">
    <div className="absolute bottom-0 left-0 w-full h-1 bg-agency-gradient"></div>
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-4 gap-16 mb-24 relative z-10">
      <div className="lg:col-span-1">
        <Link to="/" className="flex items-center gap-2 mb-8 group">
          <span className="text-3xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-400 font-sans">
            AIthena
          </span>
        </Link>
        <p className="text-white/40 text-sm leading-relaxed mb-8">
          Smo digitalna agencija, ki združuje kreativnost, tehnologijo in podatke za doseganje vrhunskih rezultatov vašega podjetja na spletu.
        </p>
        <div className="flex gap-4">
          {[FbIcon, Linkedin, Youtube, Instagram].map((Icon, i) => (
            <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-primary hover:text-white transition-all">
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-10 text-primary">STORITVE</h4>
        <ul className="space-y-4 text-sm font-bold text-white/40">
          {["Spletno oglaševanje", "Spletne trgovine", "Spletne strani", "Google oglaševanje", "Facebook oglaševanje"].map(s => <li key={s}><Link to="/storitve" className="hover:text-white transition-colors">{s}</Link></li>)}
        </ul>
      </div>
      <div>
        <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-10 text-primary">PODJETJE</h4>
        <ul className="space-y-4 text-sm font-bold text-white/40">
          <li><Link to="/splosni-pogoji" className="hover:text-white transition-colors">Splošni pogoji</Link></li>
          <li><Link to="/piskotki" className="hover:text-white transition-colors">Spletni piškotki</Link></li>
          <li><Link to="/reference" className="hover:text-white transition-colors">Reference</Link></li>
          <li><Link to="/o-nas" className="hover:text-white transition-colors">O nas</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-10 text-primary">KONTAKT</h4>
        <ul className="space-y-6 text-sm font-bold text-white/40">
          <li className="flex items-start gap-4"><MapPin className="w-5 h-5 text-primary flex-shrink-0" /><span>Montinjančevo naselje 18, <br />6276 Pobegi</span></li>
          <li className="flex items-center gap-4"><Mail className="w-5 h-5 text-primary flex-shrink-0" /><span>info@aithena.co</span></li>
          <li className="flex items-center gap-4"><Phone className="w-5 h-5 text-primary flex-shrink-0" /><span>070 743 718</span></li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-widest text-white/20">
      <p>Copyright © 2026 Aithena. Vse pravice pridržane.</p>
      <div className="flex gap-8">
        <a href="#" className="hover:text-white transition-colors">Zemljevid strani</a>
        <a href="#" className="hover:text-white transition-colors">Pravno obvestilo</a>
      </div>
    </div>
  </footer>
);

export const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
