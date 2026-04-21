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
  ArrowRight,
  Bot,
  Zap,
  Sparkles,
  Database,
  Quote,
  Star,
  MessageSquare,
  PenTool,
  BarChart3,
  Video,
  Layout,
  Instagram,
  ChevronLeft,
  ChevronRight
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
          className="flex flex-col items-center mb-10"
        >
          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/3840px-Google_2015_logo.svg.png" 
                alt="Google" 
                className="h-3 w-auto"
              />
              <span className="text-[9px] font-black text-white/50 uppercase tracking-widest">MNENJA</span>
            </div>
          </div>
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
        <ServiceItem delay={0.1} icon={Globe} title="IZDELAVA SPLETNIH STRANI" description="Moderne, hitre in varne spletne strani, ki odražajo identiteto vaše blagovne znamke in prepričajo obiskovalce." />
        <ServiceItem delay={0.2} icon={ShoppingCart} title="SPLETNE TRGOVINE" description="Ustvarjamo prodajno usmerjene e-commerce rešitve, ki strankam nudijo vrhunsko nakupovalno izkušnjo na vseh napravah." />
        <ServiceItem delay={0.3} icon={Search} title="SEO OPTIMIZACIJA" description="Dosegamo prva mesta na Googlu za ključne besede, ki vašemu podjetju prinašajo dejanski dobiček in prepoznavnost." />
        <ServiceItem delay={0.4} icon={Search} title="GOOGLE ADS OGLAŠEVANJE" description="Natančno ciljane oglaševalske kampanje, ki zagotavljajo takojšen obisk in merljiv donos na vašo naložbo." />
        <ServiceItem delay={0.5} icon={Instagram} title="SOCIALNA OMREŽJA" description="Strateško upravljanje in oglaševanje na Facebooku, Instagramu in LinkedInu za maksimalen doseg in angažiranost." />
        <ServiceItem delay={0.6} icon={Video} title="SLIKOVNA & VIDEO VSEBINA" description="Profesionalni video oglasi in predstavitvene vsebine, ki povečajo zaupanje in izboljšajo konverzije na vaši strani." />
        <ServiceItem delay={0.7} icon={PenTool} title="DIZAJN & LOGOTIPI" description="Oblikovanje unikatnih logotipov in celostne grafične podobe, ki vaše podjetje loči od konkurence." />
        <ServiceItem delay={0.8} icon={Bot} title="AI CHATBOTI & AGENTI" description="Implementacija pametnih AI rešitev za avtomatizacijo podpore in prodaje v vašem podjetju." />
        <ServiceItem delay={0.9} icon={BarChart3} title="GOOGLE ANALITIKA" description="Natančno spremljanje podatkov in analitika za nenehno optimizacijo vaše digitalne prisotnosti." />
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

const AIIntegrationSection = () => (
  <section className="py-24 bg-slate-950 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-1/2 h-full agency-gradient skew-x-12 translate-x-1/4 opacity-20 blur-3xl"></div>
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">
      <div>
        <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">AI INTEGRACIJE</p>
        <h2 className="text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter mb-8 leading-tight">
          REVOLUCIJA VAŠEGA <br />
          <span className="text-white/40">POSLOVANJA Z AI</span>
        </h2>
        <p className="text-lg text-white/60 leading-relaxed mb-12 max-w-lg">
          Implementiramo napredne rešitve umetne inteligence, ki avtomatizirajo vaše procese, izboljšajo uporabniško izkušnjo in povečajo učinkovitost vaše ekipe.
        </p>
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {[
            { title: "AVTOMATIZACIJA", desc: "Prihranite čas pri rutinskih opravilih.", icon: Zap },
            { title: "AI KLEPETALNIKI", desc: "Podpora strankam 24/7 brez premora.", icon: Bot },
            { title: "ANALIZA PODATKOV", desc: "Pametne odločitve na podlagi številk.", icon: Database },
            { title: "PAMETNE VSEBINE", desc: "Generiranje unikatnih in relevantnih objav.", icon: Sparkles }
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary flex-shrink-0">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-white uppercase tracking-tighter">{item.title}</h4>
                <p className="text-xs text-white/40">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="bg-primary hover:bg-primary-dark text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-2xl flex items-center gap-3">
          BREZPLAČEN AI PREGLED <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <div className="relative group">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 relative z-10"
        >
          <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200" alt="AI Technology" className="w-full h-auto opacity-70 group-hover:opacity-90 transition-opacity" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
        </motion.div>
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary rounded-full blur-3xl opacity-20"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent rounded-full blur-3xl opacity-20"></div>
      </div>
    </div>
  </section>
);

const Testimonials = () => {
  const [currentPage, setCurrentPage] = useState(0);
  
  const testimonials = [
    {
      name: "Dean Franca",
      role: "Stranka",
      comment: "Odlično opravljeno delo na naši spletni strani. Navdušeni smo nad vašo profesionalnostjo, odzivnostjo in pozornostjo do detajlov. Spletna stran je jasna, estetska in popolnoma ustreza našim željam. 100% priporočam!",
      rating: 5,
      isGoogle: true
    },
    {
      name: "Špela Sušnik",
      role: "Podjetnica",
      comment: "Zelo priporočam Kevina. Ko so vsi ostali IT-jevci obupali nad mojo spletno stranjo, si je Kevin vzel čas in poiskal rešitev, s katero je odpravil težavo. Medtem ko so mi drugi govorili, da je nemogoče. Vsa čast! Če potrebujete spletno stran ali oglaševanje, je Kevin zagotovo prava izbira.",
      rating: 5,
      isGoogle: true
    },
    {
      name: "Anja Kosir",
      role: "NaturVita",
      comment: "Aithena is izjemna ekipa in predvsem vrhunska pri programiranju... Brez njihove podpore, znanja in samoiniciativnih nasvetov bi bil moj začetek veliko težji.",
      rating: 5
    },
    {
      name: "Sarah Bevc",
      role: "Stranka",
      comment: "Ekipa Aithena je zelo profesionalna, zanesljiva in samoiniciativna. Razumejo česa si stranke želijo in znajo priti do rešitve tudi po bolj kreativnih poteh.",
      rating: 5
    },
    {
      name: "Boris Dolinšek",
      role: "Bovian Plus s.p.",
      comment: "Aithena je delavna, zaupanja vredna in strokovna na svojem področju. Polni so novih, svežih idej, ki jih tudi uspešno realizirajo.",
      rating: 5
    },
    {
      name: "Monika Čančar",
      role: "Chocolata.si",
      comment: "Sodelovanje z agencijo Aithena nam je bilo v zadovoljstvo. So profesionalni, ažurni in so delo opravili več kot odlično. Naša izkušnja z njimi 10/10.",
      rating: 5
    },
    {
      name: "Tomaž Bizjak",
      role: "Eko Limusin d.o.o.",
      comment: "Z delom agencije Aithena sem bil zelo zadovoljen, saj so se držali vseh dogovorjenih rokov, odzivnost je bila na pravem mestu.",
      rating: 5
    },
    {
      name: "Andreja Korbar",
      role: "KRONA FASHION",
      comment: "Ekipa Aithena je s svojim znanjem in informiranjem vse lepo speljala. Navdušili so s prenovo spletne strani.",
      rating: 5
    },
    {
      name: "Silvija Butala",
      role: "VitaNatur",
      comment: "Aithena mi je pomagala in svetovala tako pri spletni trgovini kot tudi pri sami reklami. Vedno so za akcijo in inovacijo.",
      rating: 5
    }
  ];

  const next = () => setCurrentPage((prev) => (prev + 1) % 2);
  const prev = () => setCurrentPage((prev) => (prev - 1 + 2) % 2);

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8">
          <div className="text-center md:text-left">
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">ZAUPANJE</p>
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter">
              KAJ PRAVIJO <span className="agency-gradient-text">NAŠE STRANKE</span>
            </h2>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={prev}
              className="w-14 h-14 rounded-full border-2 border-slate-200 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all group"
            >
              <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>
            <button 
              onClick={next}
              className="w-14 h-14 rounded-full border-2 border-slate-200 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all group"
            >
              <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
        
        <div className="relative pt-4 pb-12 overflow-hidden">
          <motion.div 
            animate={{ x: `-${currentPage * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex"
          >
            {[0, 1].map((page) => (
              <div key={page} className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 min-w-full px-4">
                {testimonials.slice(page * 6, page * 6 + 6).map((t: any, i) => (
                  <div 
                    key={i}
                    className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl transition-all relative group flex flex-col h-full"
                  >
                    <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10 transition-colors" />
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex gap-1">
                        {[...Array(t.rating)].map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      {t.isGoogle && (
                        <div className="flex items-center gap-1.5 transition-all">
                          <img 
                            src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/3840px-Google_2015_logo.svg.png" 
                            alt="Google" 
                            className="h-3 w-auto"
                            referrerPolicy="no-referrer"
                          />
                          <span className="text-[9px] font-black tracking-widest text-slate-400 uppercase">MNENJA</span>
                        </div>
                      )}
                    </div>
                    <p className="text-slate-600 mb-8 italic leading-relaxed text-sm relative z-10 flex-grow">{t.comment}</p>
                    <div className="flex items-center gap-4 mt-auto pt-6 border-t border-slate-50">
                      <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-black text-primary text-xs">
                        {t.name[0]}
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-900 uppercase tracking-tighter">{t.name}</h4>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>

        <div className="flex justify-center gap-3 mt-4">
          {[0, 1].map((i) => (
            <button 
              key={i}
              onClick={() => setCurrentPage(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                currentPage === i ? "w-10 bg-primary" : "w-2 bg-slate-200"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <AboutSection />
      <CaseStudies />
      <Testimonials />
      <AIIntegrationSection />
    </>
  );
};

export default Home;
