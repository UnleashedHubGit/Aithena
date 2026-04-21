import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  ShoppingCart, 
  Search, 
  Facebook,
  ChevronDown,
  ChevronUp,
  Play,
  Check,
  ArrowRight
} from 'lucide-react';
import { cn } from '../lib/utils';

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center py-24 overflow-hidden bg-slate-950">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1920" 
        alt="Agency Workspace" 
        className="w-full h-full object-cover opacity-60"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-slate-950/40"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/20"></div>
    </div>
    
    <div className="max-w-7xl mx-auto px-6 relative z-10 w-full text-center">
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="inline-block px-5 py-2 bg-primary/10 backdrop-blur-xl border border-primary/20 rounded-full text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-10 shadow-[0_0_40px_rgba(35,104,233,0.1)]"
        >
          PREMIUM DIGITAL AGENCY 2024
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] mb-10 tracking-tighter uppercase">
          OBLIKUJEMO <br />
          <span className="text-white/40">PRIHODNOST</span>
        </h1>
        
        <p className="text-lg lg:text-xl text-white/60 mb-14 max-w-2xl mx-auto leading-relaxed font-medium">
          V agenciji Aithena združujemo moč umetne inteligence z neustrašno kreativnostjo, da vaše podjetje popeljemo tja, kjer konkurenca obstane.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white px-12 py-6 rounded-full font-black text-[11px] transition-all shadow-2xl uppercase tracking-[0.2em] group">
            ZAČNIMO PROJEKT <ArrowRight className="inline-block ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button className="w-full sm:w-auto bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white px-12 py-6 rounded-full font-black text-[11px] transition-all uppercase tracking-[0.2em]">
            NAŠE REFERENCE
          </button>
        </div>
      </motion.div>
    </div>
    
    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/20">
      <span className="text-[9px] font-black uppercase tracking-[0.5em] animate-pulse">Scroll</span>
      <div className="w-px h-12 bg-gradient-to-b from-white/20 via-white/10 to-transparent"></div>
    </div>
  </section>
);

const ServiceItem = ({ icon: Icon, title, description, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="flex flex-col p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150"></div>
    <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center mb-8 relative z-10 group-hover:bg-primary group-hover:text-white transition-colors">
      <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
    </div>
    <h3 className="text-xl font-black text-slate-900 leading-tight mb-4 uppercase tracking-tighter relative z-10">{title}</h3>
    <p className="text-sm text-slate-500 mb-8 leading-relaxed relative z-10">{description}</p>
    <div className="mt-auto relative z-10">
      <a href="#" className="inline-flex items-center gap-2 text-xs font-black text-primary uppercase tracking-widest group-hover:gap-4 transition-all">
        RAZIŠČI VEČ <ArrowRight className="w-4 h-4" />
      </a>
    </div>
  </motion.div>
);

const Services = () => (
  <section id="storitve" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div className="max-w-2xl">
          <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">NAŠE STORITVE</p>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none">
            CELOSTNE REŠITVE ZA <br />
            <span className="agency-gradient-text">VAŠ DIGITALNI USPEH</span>
          </h2>
        </div>
        <div className="hidden md:block">
          <button className="px-8 py-4 border-2 border-slate-200 rounded-full font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all">
            VSE STORITVE
          </button>
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ServiceItem delay={0.1} icon={Search} title="SEO OPTIMIZACIJA" description="Dosegamo prva mesta na Googlu za ključne besede, ki vašemu podjetju prinašajo dejanski dobiček in prepoznavnost." />
        <ServiceItem delay={0.2} icon={ShoppingCart} title="SPLETNE TRGOVINE" description="Ustvarjamo prodajno usmerjene e-commerce rešitve, ki strankam nudijo vrhunsko nakupovalno izkušnjo na vseh napravah." />
        <ServiceItem delay={0.3} icon={Globe} title="SPLETNE STRANI" description="Moderne, hitre in varne spletne strani, ki odražajo identiteto vaše blagovne znamke in prepričajo obiskovalce." />
        <ServiceItem delay={0.4} icon={Search} title="GOOGLE ADS" description="Natančno ciljane oglaševalske kampanje, ki zagotavljajo takojšen obisk in merljiv donos na vašo naložbo." />
        <ServiceItem delay={0.5} icon={Facebook} title="SOCIALNA OMREŽJA" description="Strateško upravljanje in oglaševanje na Facebooku, Instagramu in LinkedInu za maksimalen doseg in angažiranost." />
        <ServiceItem delay={0.6} icon={Play} title="VIDEO PRODUKCIJA" description="Profesionalni video oglasi in predstavitvene vsebine, ki povečajo zaupanje in izboljšajo konverzije na vaši strani." />
      </div>
    </div>
  </section>
);

const AboutSection = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const accordions = [
    { title: "INOVACIJE IN TEHNOLOGIJA", content: "V agenciji Aithena ne sledimo le trendom, temveč jih soustvarjamo. Z uporabo najnovejših AI orodij in razvojnih procesov zagotavljamo, da so vaše rešitve vedno korak pred konkurenco." },
    { title: "CELOSTNA DIGITALNA STRATEGIJA", content: "Vaš uspeh ni naključje. Je rezultat premišljene strategije, ki združuje vrhunski dizajn, tehnično brezhibnost in učinkovit digitalni marketing." },
    { title: "MERLJIVI REZULTATI", content: "Verjamemo v podatke, ne v ugibanja. Vsaka naša odločitev temelji na analitiki, kar nam omogoča nenehno optimizacijo in doseganje vrhunskih donosov na vašo naložbo." },
    { title: "PARTNERSTVO NA DOLGI ROK", content: "Nismo le vaš izvajalec, smo vaš strateški partner. Z vami rastemo, se prilagajamo trgu in skupaj premagujemo nove digitalne izzive." }
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-agency-gradient"></div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-3xl overflow-hidden shadow-2xl relative z-10"
            >
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" alt="Office Life" className="w-full h-auto" referrerPolicy="no-referrer" />
            </motion.div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-primary/5 rounded-full pointer-events-none"></div>
          </div>
          <div>
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">ZAKAJ AITHENA?</p>
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-tight mb-12">
              DIGITALNA ODLIČNOST <br />
              <span className="text-slate-400">BREZ KOMPROMISOV</span>
            </h2>
            <div className="space-y-4">
              {accordions.map((item, i) => (
                <div key={i} className="border-b border-slate-200 overflow-hidden">
                  <button 
                    onClick={() => setOpenIndex(openIndex === i ? -1 : i)} 
                    className="w-full py-6 flex items-center justify-between text-left group"
                  >
                    <span className={cn("text-lg font-black uppercase tracking-tighter transition-colors", openIndex === i ? "text-primary" : "text-slate-700 group-hover:text-primary")}>
                      {item.title}
                    </span>
                    <div className={cn("w-8 h-8 rounded-full flex items-center justify-center transition-all", openIndex === i ? "bg-primary text-white rotate-180" : "bg-slate-100 text-slate-400 group-hover:bg-primary/10 group-hover:text-primary")}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>
                  <AnimatePresence>
                    {openIndex === i && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }} 
                        animate={{ height: 'auto', opacity: 1 }} 
                        exit={{ height: 0, opacity: 0 }} 
                        className="overflow-hidden"
                      >
                        <div className="pb-8 text-base text-slate-500 leading-relaxed max-w-xl">
                          <p className="mb-6">{item.content}</p>
                          <button className="text-primary font-black text-xs uppercase tracking-widest flex items-center gap-2 group">
                            VEČ O NAŠEM PRISTOPU <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CaseStudies = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 text-center md:text-left">
        <div>
          <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">NAŠE DELO</p>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter">
            PROJEKTI, KI <span className="agency-gradient-text">ODMEVAJO</span>
          </h2>
        </div>
        <button className="px-8 py-4 bg-slate-900 text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-primary transition-all self-center md:self-end">
          VSI PROJEKTI
        </button>
      </div>
      <div className="grid md:grid-cols-3 gap-10">
        {[
          { title: "ŽŠAM CELJE", category: "WEB & SEO", img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800" },
          { title: "ODEJA ŠKOFJA LOKA", category: "E-COMMERCE", img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800" },
          { title: "KÄRCHER KUŠLJAN", category: "MARKETING", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800" }
        ].map((c, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative h-[500px] rounded-[2rem] overflow-hidden shadow-2xl cursor-pointer"
          >
            <img src={c.img} alt={c.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
            <div className="absolute bottom-0 left-0 p-10 text-white w-full">
              <p className="text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-2">{c.category}</p>
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-6 leading-tight">{c.title}</h3>
              <div className="h-1 w-0 bg-white group-hover:w-full transition-all duration-500 mb-6"></div>
              <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-xs font-bold uppercase tracking-widest">Poglej projekt</span>
                <div className="w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const AcademySection = () => (
  <section className="py-24 bg-slate-950 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-1/2 h-full agency-gradient skew-x-12 translate-x-1/4 opacity-20 blur-3xl"></div>
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">
      <div>
        <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">AITHENA AKADEMIJA</p>
        <h2 className="text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter mb-8 leading-tight">
          DELIMO ZNANJE, <br />
          <span className="text-white/40">KI USTVARJA VREDNOST</span>
        </h2>
        <p className="text-lg text-white/60 leading-relaxed mb-12 max-w-lg">
          Postanite mojster digitalnega marketinga z našimi ekskluzivnimi video tečaji, e-priročniki in strokovnimi članki.
        </p>
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {[
            { title: "VIDEO TEČAJI", desc: "Učite se v svojem tempu." },
            { title: "E-PRIROČNIKI", desc: "Poglobljeno znanje v PDF." },
            { title: "BLOG ČLANKI", desc: "Tedenske novice in trendi." },
            { title: "CERTIFIKATI", desc: "Potrdite svoje znanje." }
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary flex-shrink-0 mt-1">
                <Check className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-black text-white uppercase tracking-tighter">{item.title}</h4>
                <p className="text-xs text-white/40">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="bg-primary hover:bg-primary-dark text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-2xl">
          VSTOPITE V AKADEMIJO
        </button>
      </div>
      <div className="relative group cursor-pointer">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 relative z-10"
        >
          <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200" alt="Academy Video" className="w-full h-auto opacity-60 group-hover:opacity-80 transition-opacity" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
              <Play className="w-10 h-10 text-primary fill-primary ml-1" />
            </div>
          </div>
        </motion.div>
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary rounded-full blur-3xl opacity-20"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent rounded-full blur-3xl opacity-20"></div>
      </div>
    </div>
  </section>
);

export const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <AboutSection />
      <CaseStudies />
      <AcademySection />
    </>
  );
};

export default Home;
