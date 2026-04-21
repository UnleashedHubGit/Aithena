import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink } from 'lucide-react';

const ReferenceCard = ({ title, category, img, desc, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="group bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100 hover:shadow-2xl transition-all h-full flex flex-col"
  >
    <div className="relative h-72 overflow-hidden">
      <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
      <div className="absolute bottom-6 left-6">
        <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-3 inline-block">
          {category}
        </div>
        <h3 className="text-2xl font-black text-white uppercase tracking-tighter leading-tight">{title}</h3>
      </div>
    </div>
    <div className="p-10 flex-grow flex flex-col">
      <p className="text-sm text-slate-500 mb-8 leading-relaxed font-medium line-clamp-3">{desc}</p>
      <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
        <a href="#" className="inline-flex items-center gap-2 text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] group-hover:text-primary transition-all">
          POGLEJ ŠTUDIJO <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </a>
        <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-primary group-hover:text-white transition-all cursor-pointer">
          <ExternalLink className="w-4 h-4" />
        </div>
      </div>
    </div>
  </motion.div>
);

export const References = () => {
  const references = [
    { title: "LUMINA HOME", category: "WEB DESIGN", desc: "Digitalna preobrazba luksuzne pohištvene znamke z integracijo interaktivnega vizualizatorja prostorov.", img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800" },
    { title: "ECO MOTION", category: "E-COMMERCE", desc: "Zasnova in razvoj napredne spletne trgovine za električna kolesa s prilagojenim konfiguratorjem opreme.", img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800" },
    { title: "TEHNIKA PLUS", category: "SEO & ADS", desc: "Povečanje organskega prometa za 240 % v 8 mesecih skozi strateško optimizacijo in usmerjeno oglaševanje.", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800" },
    { title: "HEALTH HUB", category: "MOBILE APP", desc: "Intuinitivna mobilna aplikacija za spremljanje telesne pripravljenosti s povezljivostjo s senzorji.", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800" },
    { title: "SOLAR INNOVATE", category: "BRANDING", desc: "Celostna grafična podoba za visoko-tehnološko podjetje na področju obnovljivih virov energije.", img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800" },
    { title: "GLOBAL LOGISTICS", category: "ENTERPRISE", desc: "Razvoj kompleksnega B2B portala za sledenje pošiljkam v realnem času z ERP integracijo.", img: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=800" }
  ];

  return (
    <div className="pb-24">
      <section className="agency-gradient py-16 lg:py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">PORTFELJ / REFERENCE</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-tight">
              ŠTUDIJE <br />
              <span className="text-white/60">PRIMEROV</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Rezultati, ki govorijo sami zase. Poglejte, kako smo pomagali brandov vseh velikosti osvojiti digitalni prostor.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-4 relative z-20 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {references.map((r, i) => (
          <ReferenceCard key={i} {...r} delay={i * 0.1} />
        ))}
      </div>

      <section className="mt-40 bg-slate-900 rounded-[4rem] mx-6 py-24 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter mb-8 leading-tight">POSTANITE NAŠA NASLEDNJA <br /><span className="agency-gradient-text text-white">ZGODBA O USPEHU</span></h2>
          <p className="text-white/50 mb-12 max-w-2xl mx-auto text-lg leading-relaxed font-medium">Pridružite se več kot 500 podjetjem, ki so z našo pomočjo presegla svoje prodajne cilje in zavladala na trgu.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="bg-primary text-white hover:bg-white hover:text-slate-900 px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl">
              KONTAKT ZA PROJEKT
            </button>
            <div className="flex items-center gap-4 text-white/40">
              <span className="text-xs font-black uppercase tracking-[0.2em]">Ali pišite na</span>
              <a href="mailto:info@althena.co" className="text-white font-bold border-b border-primary hover:text-primary transition-colors">info@althena.co</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default References;
