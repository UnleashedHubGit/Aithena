import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, TrendingUp, Users, Target, Zap, BarChart3, Globe } from 'lucide-react';
import { cn } from '../lib/utils';

const VictoryMetric = ({ label, value, icon: Icon }: any) => (
  <div className="flex items-center gap-3 bg-slate-900/50 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-2xl">
    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
      <Icon className="w-4 h-4 text-primary" />
    </div>
    <div>
      <p className="text-[10px] font-black text-white/40 uppercase tracking-widest leading-none mb-1">{label}</p>
      <p className="text-sm font-black text-white leading-none">{value}</p>
    </div>
  </div>
);

const CaseStudyCard = ({ title, category, img, desc, metrics, delay, tags }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    className="group relative bg-slate-900 rounded-[3rem] overflow-hidden border border-white/5 hover:border-white/10 transition-all shadow-2xl h-full flex flex-col"
  >
    {/* Image Section */}
    <div className="relative h-80 overflow-hidden">
      <img 
        src={img} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-80" 
        referrerPolicy="no-referrer" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
      
      {/* Category Tag */}
      <div className="absolute top-6 left-6 flex gap-2">
        <div className="bg-primary/20 backdrop-blur-md border border-primary/30 text-primary-light px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
          {category}
        </div>
      </div>

      {/* Title Over Image */}
      <div className="absolute bottom-6 left-6 right-6">
        <h3 className="text-3xl lg:text-4xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-4">
          {title}
        </h3>
        <div className="flex flex-wrap gap-2">
          {tags?.map((tag: string, i: number) => (
            <span key={i} className="text-[9px] font-bold text-white/40 uppercase tracking-widest">{tag} {i < tags.length - 1 && "•"}</span>
          ))}
        </div>
      </div>
    </div>

    {/* Content Section */}
    <div className="p-8 lg:p-10 flex-grow flex flex-col">
      <p className="text-slate-400 text-sm leading-relaxed font-medium mb-8">
        {desc}
      </p>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        {metrics.map((m: any, i: number) => (
          <VictoryMetric key={i} {...m} />
        ))}
      </div>

      <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
        <button className="flex items-center gap-3 text-[10px] font-black text-white uppercase tracking-[0.2em] group/btn transition-all hover:text-primary">
          RAZKRITE STRATEGIJO 
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center transition-all group-hover/btn:bg-primary group-hover/btn:text-white">
            <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
          </div>
        </button>
        <div className="text-white/20 hover:text-white transition-colors cursor-pointer">
          <ExternalLink className="w-5 h-5" />
        </div>
      </div>
    </div>
  </motion.div>
);

export const SuccessStories = () => {
  const caseStudies = [
    { 
      title: "LUMINA DESIGN", 
      category: "E-COMMERCE REVOLUTION", 
      desc: "Kako smo luksuzno znamko pohištva z AI personalizacijo popeljali na globalni trg in povečali konverzijo za 145%.", 
      img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
      tags: ["AI SHOPPING", "REACT", "GLOBAL SEO"],
      metrics: [
        { label: "Rast prodaje", value: "+145%", icon: TrendingUp },
        { label: "ROAS", value: "8.4x", icon: Target }
      ]
    },
    { 
      title: "TECHCORE SAAS", 
      category: "LEAD GENERATION", 
      desc: "Optimizacija prodajnega lijaka za B2B platformo, ki je z uporabo AI agentov avtomatizirala 80% komunikacije.", 
      img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800",
      tags: ["AI AGENTS", "CRM INTEGRATION", "B2B"],
      metrics: [
        { label: "Lead Gen", value: "3.2x", icon: Users },
        { label: "Shranjen čas", value: "24h/teden", icon: Zap }
      ]
    },
    { 
      title: "VITA WELLNESS", 
      category: "DIGITAL MARKETING", 
      desc: "Celostna prenova digitalne prisotnosti, ki je lokalno kliniko spremenila v regijskega vodjo na področju estetike.", 
      img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
      tags: ["ADS", "CONTENT STRATEGY", "SEO"],
      metrics: [
        { label: "Nive stranke", value: "+280/mo", icon: Users },
        { label: "CPA Znižanje", value: "-45%", icon: BarChart3 }
      ]
    },
    { 
      title: "SOLAR LOGIC", 
      category: "CUSTOM SOFTWARE", 
      desc: "Razvoj kompleksnega sistema za upravljanje sončnih elektrarn z napredno napovedno analitiko.", 
      img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
      tags: ["DASHBOARDS", "IOT DATA", "PREDICTIVE"],
      metrics: [
        { label: "Natančnost", value: "99.2%", icon: Target },
        { label: "Št. uporabnikov", value: "12k+", icon: Globe }
      ]
    },
    { 
      title: "MODNA KRONA", 
      category: "BRANDING & WEB", 
      desc: "Rebranding modne hiše, ki je z novim digitalnim pristopom dosegla generacijo Z in povečala engagement.", 
      img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800",
      tags: ["REBRANDING", "UX/UI", "SOCIAL"],
      metrics: [
        { label: "Engagement", value: "+310%", icon: TrendingUp },
        { label: "Retencija", value: "45%", icon: Users }
      ]
    },
    { 
      title: "LOGISTIC FLOW", 
      category: "AI AUTOMATION", 
      desc: "Implementacija AI za razvrščanje dokumentacije v logističnem podjetju, kar je popolnoma odpravilo napake pri vnosu.", 
      img: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=800",
      tags: ["OCR AI", "PROCESSES", "AUTOMATION"],
      metrics: [
        { label: "Napake", value: "0.0%", icon: BarChart3 },
        { label: "Učinkovitost", value: "+120%", icon: Zap }
      ]
    }
  ];

  return (
    <div className="bg-slate-950 pb-24 min-h-screen selection:bg-primary selection:text-white">
      {/* Header Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[500px] agency-gradient opacity-10 blur-[120px] rounded-full -translate-y-1/2"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="agency-gradient-text font-black text-xs uppercase tracking-[0.4em] mb-8">CASE STUDIES / REZULTATI</p>
            <h1 className="text-5xl lg:text-8xl font-black text-white uppercase tracking-tighter mb-10 leading-[0.85]">
              NAŠE <span className="agency-gradient-text italic">ZMAGE</span> <br />
              SO VAŠ <span className="text-white/20">USPEH</span>
            </h1>
            <p className="text-lg lg:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed font-medium">
              Ne prodajamo storitev, prodajamo rezultate. Spodaj so dokazi o tem, kako s pomočjo AI in vrhunskega inženiringa premikamo meje mogočega.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-2 gap-8 items-stretch">
        {caseStudies.map((cs, i) => (
          <div key={cs.title} className={cn(i === 0 || i === 3 ? "lg:col-span-2" : "col-span-1")}>
            <CaseStudyCard {...cs} delay={i * 0.1} />
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <section className="mt-32 max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[4rem] py-24 px-10 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-slate-50/50 -z-10"></div>
          <div className="max-w-4xl mx-auto relative z-10">
            <h2 className="text-4xl lg:text-6xl font-black text-slate-900 uppercase tracking-tighter mb-8 leading-tight">
              HOČETE PODOBNE <br />
              <span className="agency-gradient-text italic pr-4">REZULTATE?</span>
            </h2>
            <p className="text-slate-500 mb-12 max-w-xl mx-auto text-lg leading-relaxed font-medium">
              Dovolj je bilo ugibanja. Čas je, da vaše podjetje opremimo z orodji, ki prinašajo merljive zmage. Prvi posvet je popolnoma brezplačen.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="agency-gradient text-white hover:scale-105 px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-primary/20">
                REZERVIRAJ POSVET
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SuccessStories;
