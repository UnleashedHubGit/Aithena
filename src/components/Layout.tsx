import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ScrollTop } from './ScrollTop';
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
  Instagram,
  Video,
  Globe,
  ShoppingCart,
  Layers,
  Zap,
  Bot,
  ScanEye,
  MessageSquare,
  PenTool,
  FileText,
  BarChart3,
  Search,
  Target,
  LineChart,
  Share2,
  Package,
  BadgeCheck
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
          title: 'Spletne rešitve',
          items: [
            { name: 'Izdelava spletnih strani', href: '/storitve/izdelava-spletnih-strani', icon: Globe },
            { name: 'Izdelava spletnih trgovin', href: '/storitve/izdelava-spletnih-trgovin', icon: ShoppingCart },
            { name: 'Spletne platforme', href: '/storitve/spletne-platforme', icon: Layers },
            { name: 'Ecommerce avtomatizacija', href: '/storitve/avtomatizacija', icon: Zap }
          ]
        },
        {
          title: 'AI poslovni agenti',
          items: [
            { name: 'Izdelava AI agentov po meri', href: '/storitve/ai-resitve', icon: Bot },
            { name: 'Kloniranje obraza in glasu', href: '/storitve/avtomatizacija', icon: ScanEye },
            { name: 'Ustvarjanje vsebin z AI', href: '/storitve/avtomatizacija', icon: FileText },
            { name: 'Tržne raziskave z AI', href: '/storitve/avtomatizacija', icon: BarChart3 }
          ]
        },
        {
          title: 'Napredna avtomatizacija',
          items: [
            { name: 'Avtomatizacija delovnih procesov', href: '/storitve/avtomatizacija', icon: Cpu },
            { name: 'Avtomatizacija e-pošte', href: '/storitve/avtomatizacija', icon: MessageSquare },
            { name: 'Avtomatizacija blog objav', href: '/storitve/avtomatizacija', icon: PenTool },
            { name: 'Avtomatizacija poročil', href: '/storitve/avtomatizacija', icon: BarChart3 }
          ]
        },
        {
          title: 'Strategija & rast',
          items: [
            { name: 'SEO optimizacija', href: '/storitve/seo-optimizacija', icon: Search },
            { name: 'Google & Meta oglaševanje', href: '/storitve/google-ads', icon: Target },
            { name: 'UGC video oglasi', href: '/storitve/ugc-video', icon: Video },
            { name: 'Avtomatizacija socialnih omrežij', href: '/storitve/avtomatizacija', icon: Share2 }
          ]
        }
      ]
    },
    { name: 'REFERENCE', href: '/reference' },
    { name: 'NAŠE ZMAGE', href: '/nase-zmage' },
    { name: 'ZAKAJ IZBRATI NAS', href: '/zakaj-mi' },
    { name: 'BLOG', href: '/blog' },
    { name: 'O NAS', href: '/o-nas' },
  ];

  return (
    <header className="w-full bg-white/80 backdrop-blur-md z-50 sticky top-0 border-b border-slate-100">
      <div className="hidden lg:block border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-2.5 group">
              <Mail className="w-3.5 h-3.5 text-primary" />
              <div className="flex items-center">
                <span className="font-black lowercase text-slate-900 leading-tight">info@aithena.co</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5 group">
              <Phone className="w-3.5 h-3.5 text-primary" />
              <div className="flex items-center">
                <span className="font-black text-slate-900 leading-tight">070 743 718</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5 ml-4 pl-4 border-l border-slate-100">
              <Clock className="w-3.5 h-3.5 text-primary/50" />
              <span className="font-bold text-slate-400 normal-case">Dosegljivi vsak dan 9:00 - 21:00</span>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-6 transition-all">
              <Link to="/vizitka" className="hover:text-primary transition-colors">Vizitka podjetja</Link>
              <Link to="/pomoc" className="hover:text-primary transition-colors pl-6 border-l border-slate-100">Pomoč</Link>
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
        
        <div className="hidden lg:flex flex-1 justify-center gap-8 items-center">
          {navLinks.map((link) => (
            <div 
              key={link.name} 
              className="relative h-full flex items-center"
              onMouseEnter={() => setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <div className="flex items-center gap-2 cursor-pointer group py-4 relative">
                <Link to={link.href} className="text-[11px] font-black text-slate-700 group-hover:text-primary transition-colors uppercase tracking-[0.15em] relative z-10">{link.name}</Link>
                {link.dropdown && <ChevronDown className={cn("w-3.5 h-3.5 text-slate-300 transition-all duration-500 ease-in-out relative z-10", activeDropdown === link.name && "rotate-180 text-primary")} />}
                <motion.div 
                  className="absolute bottom-3 left-0 w-0 h-0.5 bg-agency-gradient transition-all duration-500 group-hover:w-full"
                  initial={false}
                  animate={activeDropdown === link.name ? { width: '100%' } : {}}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex-1 lg:flex-none flex justify-end items-center gap-4">
          <Link to="/kontakt" className="hidden lg:block bg-slate-900 text-white px-6 py-3 rounded-full text-[11px] font-black uppercase tracking-widest hover:agency-gradient transition-all shadow-lg">
            KONTAKT
          </Link>
          <button className="lg:hidden text-slate-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <div className="space-y-1.5"><div className="w-6 h-0.5 bg-slate-900"></div><div className="w-6 h-0.5 bg-slate-900"></div><div className="w-6 h-0.5 bg-slate-900"></div></div>
          </button>
        </div>
      </div>

      {/* Mega Menu Overlay */}
      <AnimatePresence>
        {activeDropdown && navLinks.find(l => l.name === activeDropdown)?.dropdown && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute top-full left-0 w-full z-40 bg-white border-b border-slate-100 shadow-[0_45px_100px_-20px_rgba(0,0,0,0.15)] pt-2 overflow-y-auto max-h-[80vh] scrollbar-thin scrollbar-thumb-slate-200"
            onMouseEnter={() => setActiveDropdown(activeDropdown)}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <div className="max-w-7xl mx-auto px-10 py-4">
              <div className={cn(
                "grid gap-x-12 gap-y-3",
                navLinks.find(l => l.name === activeDropdown)?.dropdown?.length === 1 ? "grid-cols-1 max-w-xs" : "grid-cols-4"
              )}>
                {navLinks.find(l => l.name === activeDropdown)?.dropdown?.map((section) => (
                  <div key={section.title} className="relative group/section">
                    <h4 className="text-[9.5px] font-black agency-gradient-text uppercase tracking-[0.25em] mb-3 flex items-center gap-2">
                      <span className="w-4 h-[1px] bg-primary opacity-30"></span>
                      {section.title}
                    </h4>

                    <ul className="space-y-0">
                      {section.items.map((item) => (
                        <li key={item.name}>
                          <Link 
                            to={item.href}
                            className="group/item flex items-center gap-3 py-1.5 px-2 -mx-2 rounded-lg hover:bg-slate-50 transition-all duration-300 relative overflow-hidden"
                            onClick={() => setActiveDropdown(null)}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                            
                            {item.icon && (
                              <div className="relative z-10 w-7 h-7 rounded-md bg-white border border-slate-100 flex items-center justify-center text-slate-400 group-hover/item:text-primary group-hover/item:border-primary/20 transition-all duration-500 shadow-sm">
                                <item.icon className="w-3 h-3 transition-transform duration-500 group-hover/item:scale-110" />
                              </div>
                            )}
                            <div className="flex flex-col relative z-10">
                              <span className="text-[10.5px] font-bold text-slate-700 group-hover/item:text-primary transition-colors leading-tight uppercase tracking-tight">
                                {item.name}
                              </span>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {(navLinks.find(l => l.name === activeDropdown)?.dropdown?.length || 0) > 1 && (
                <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-center">
                  <Link 
                    to="tel:070743718" 
                    className="group/cta flex items-center gap-4 bg-slate-50 hover:bg-primary transition-all duration-500 px-6 py-2.5 rounded-[1.25rem] border border-slate-100 hover:border-primary shadow-sm hover:shadow-xl hover:shadow-primary/20"
                  >
                    <div className="flex flex-col">
                      <span className="text-[8px] font-black text-slate-400 group-hover/cta:text-white/60 uppercase tracking-[0.3em] mb-0.5">
                        Potrebujete dodatne informacije glede storitev ali pomoč?
                      </span>
                      <span className="text-[12px] font-black text-slate-900 group-hover/cta:text-white uppercase tracking-wider">
                        Pokličite nas na 070 743 718
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary group-hover/cta:translate-x-2 transition-transform duration-500 shadow-sm">
                      <Phone className="w-4 h-4 fill-primary" />
                    </div>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
                    <div className="pl-4 space-y-6 mt-6 border-l-2 border-slate-100">
                      {link.dropdown.map(section => (
                        <div key={section.title}>
                          <p className="text-[10px] font-black agency-gradient-text uppercase tracking-[0.2em] mb-4">{section.title}</p>
                          <div className="space-y-4">
                            {section.items.map(item => (
                              <Link 
                                key={item.name} 
                                to={item.href} 
                                className="flex items-center gap-3 text-sm font-bold text-slate-700" 
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {item.icon && (
                                  <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover:agency-gradient group-hover:text-white transition-all duration-300">
                                    <item.icon className="w-4 h-4" />
                                  </div>
                                )}
                                <span className="uppercase tracking-tight text-[12px]">{item.name}</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link to="/kontakt" className="agency-gradient text-white text-center py-4 rounded-xl font-black uppercase tracking-widest" onClick={() => setIsMobileMenuOpen(false)}>POŠLJI POVPRAŠEVANJE</Link>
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
        <p className="text-white text-sm leading-relaxed mb-8 font-medium">
          Smo digitalna agencija, ki združuje kreativnost, tehnologijo in podatke za doseganje vrhunskih rezultatov vašega podjetja na spletu.
        </p>
        <div className="flex gap-4">
          {[
            { Icon: FbIcon, color: "text-[#1877F2]", hoverBg: "hover:bg-[#1877F2]" },
            { Icon: Linkedin, color: "text-[#0077B5]", hoverBg: "hover:bg-[#0077B5]" },
            { Icon: Youtube, color: "text-[#FF0000]", hoverBg: "hover:bg-[#FF0000]" },
            { Icon: Instagram, color: "text-[#E4405F]", hoverBg: "hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888]" }
          ].map((social, i) => (
            <a 
              key={i} 
              href="#" 
              className={cn(
                "w-10 h-10 rounded-full bg-white/5 flex items-center justify-center transition-all duration-300 group",
                social.hoverBg,
                "hover:text-white"
              )}
            >
              <social.Icon className={cn("w-5 h-5 transition-colors duration-300", social.color, "group-hover:text-white")} />
            </a>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-10 agency-gradient-text">STORITVE</h4>
        <ul className="space-y-4 text-sm font-bold text-white">
          {["Izdelava spletnih strani", "Spletne trgovine", "SEO optimizacija", "Google & FB oglaševanje", "AI rešitve", "Dizajn & foto/video"].map(s => <li key={s}><Link to="/storitve" className="hover:agency-gradient-text transition-all block">{s}</Link></li>)}
        </ul>
      </div>
      <div>
        <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-10 agency-gradient-text">PODJETJE</h4>
        <ul className="space-y-4 text-sm font-bold text-white">
          <li><Link to="/splosni-pogoji" className="hover:agency-gradient-text transition-all block">Splošni pogoji</Link></li>
          <li><Link to="/piskotki" className="hover:agency-gradient-text transition-all block">Spletni piškotki</Link></li>
          <li><Link to="/reference" className="hover:agency-gradient-text transition-all block">Reference</Link></li>
          <li><Link to="/o-nas" className="hover:agency-gradient-text transition-all block">O nas</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-10 agency-gradient-text">KONTAKT</h4>
        <ul className="space-y-6 text-sm font-bold text-white">
          <li className="flex items-start gap-4 group cursor-pointer transition-all">
            <MapPin className="w-5 h-5 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
            <span className="group-hover:agency-gradient-text transition-all">Montinjančevo naselje 18, <br />6276 Pobegi</span>
          </li>
          <li className="flex items-center gap-4 group cursor-pointer transition-all">
            <Mail className="w-5 h-5 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
            <span className="group-hover:agency-gradient-text transition-all">info@aithena.co</span>
          </li>
          <li className="flex items-center gap-4 group cursor-pointer transition-all">
            <Phone className="w-5 h-5 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
            <span className="group-hover:agency-gradient-text transition-all">070 743 718</span>
          </li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-widest text-white/40">
      <p>Copyright © 2026 Aithena. Vse pravice pridržane.</p>
      <div className="flex gap-8">
        <a href="#" className="hover:agency-gradient-text transition-all">Zemljevid strani</a>
        <a href="#" className="hover:agency-gradient-text transition-all">Pravno obvestilo</a>
      </div>
    </div>
  </footer>
);

export const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollTop />
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
