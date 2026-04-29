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
  Cpu,
  Mail,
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
  ChevronRight,
  Compass,
  TrendingUp,
  HelpCircle,
  Plus,
  Minus
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Disclosure, Transition } from '@headlessui/react';

const Hero = () => (
  <section className="relative min-h-[80vh] flex items-center justify-center py-24 overflow-hidden bg-slate-950">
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
        className="max-w-6xl mx-auto"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex flex-col items-center mb-10"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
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

            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black text-white uppercase tracking-tighter">PRIMERJAM.SI</span>
                <span className="text-[9px] font-black text-white/50 uppercase tracking-widest ml-1">MNENJA</span>
              </div>
            </div>
          </div>
        </motion.div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-10 tracking-tighter uppercase text-balance">
          CELOSTNE REŠITVE ZA <span className="agency-gradient-text">VAŠ DIGITALNI USPEH</span>
        </h1>
        
        <p className="text-lg lg:text-xl text-white/60 mb-14 max-w-2xl mx-auto leading-relaxed font-medium">
          V agenciji Aithena združujemo dolgoletne izkušnje in moč umetne inteligence, da vaše podjetje popeljemo tja, kjer konkurenca obstane.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="w-full sm:w-auto agency-gradient hover:brightness-110 text-white px-12 py-6 rounded-full font-black text-[11px] transition-all shadow-2xl uppercase tracking-[0.2em] group">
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
    className="flex flex-col p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)] transition-all duration-500 group relative overflow-hidden h-full"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 transition-transform duration-700 group-hover:scale-[2] group-hover:bg-primary/10"></div>
    <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-10 relative z-10 transition-all duration-500 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-primary/10">
      <Icon className="w-8 h-8 text-primary transition-colors duration-500" />
    </div>
    <h3 className="text-xl font-black text-slate-800 leading-tight mb-4 uppercase tracking-tighter relative z-10">{title}</h3>
    <p className="text-sm text-slate-500 mb-10 leading-relaxed relative z-10 flex-grow font-medium">{description}</p>
    <div className="mt-auto relative z-10 flex justify-center">
      <button className="flex items-center gap-3 bg-slate-50 group-hover:bg-slate-900 px-8 py-3.5 rounded-full transition-all duration-300 group/btn border border-slate-100 group-hover:border-slate-900 shadow-sm w-full justify-center">
        <span className="text-[10px] font-black text-slate-600 group-hover:text-white uppercase tracking-widest transition-colors">PREBERI VEČ</span>
        <ArrowRight className="w-4 h-4 text-primary group-hover:text-white transition-all duration-300 group-hover/btn:translate-x-1" />
      </button>
    </div>
  </motion.div>
);

const Services = () => (
  <section id="storitve" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col items-center text-center mb-16 gap-6">
        <div className="max-w-2xl">
          <p className="agency-gradient-text font-black text-xs uppercase tracking-[0.3em] mb-4">NAŠE STORITVE</p>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-tight">
            KOMPLETNA PODPORA ZA <br />
            <span className="agency-gradient-text">VAŠO POSLOVNO RAST</span>
          </h2>
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <ServiceItem delay={0.1} icon={Globe} title="SPLETNE STRANI" description="Moderne, hitre in varne spletne strani, ki odražajo identiteto vaše blagovne znamke." />
        <ServiceItem delay={0.2} icon={ShoppingCart} title="SPLETNE TRGOVINE" description="Prodajno usmerjene e-commerce rešitve s poudarkom na konverzijah in uporabniški izkušnji." />
        <ServiceItem delay={0.3} icon={Cpu} title="SPLETNE PLATFORME" description="Razvoj kompleksnih portalov in sistemov po meri za specifične poslovne izzive." />
        <ServiceItem delay={0.4} icon={Facebook} title="FACEBOOK OGLAŠEVANJE" description="Strateško načrtovanje in vodenje oglasnih kampanj za maksimalen doseg in prodajo." />
        <ServiceItem delay={0.5} icon={Search} title="GOOGLE OGLAŠEVANJE" description="Natančno ciljani oglasi v iskalnem omrežju, ki prinašajo takojšnje rezultate." />
        <ServiceItem delay={0.6} icon={Mail} title="EMAIL MARKETING" description="Avtomatizirane email sekvence in kampanje, ki krepijo zvestobo vaših strank." />
        <ServiceItem delay={0.7} icon={Video} title="UGC VIDEO OGLASI" description="Avtentične video vsebine z vplivneži, ki drastično povečajo zaupanje in prodajo." />
        <ServiceItem delay={0.8} icon={Zap} title="AI AVTOMATIZACIJA PROCESOV" description="Workflow avtomatizacija, ki vam prihrani čas in optimizira vaše vsakodnevno poslovanje." />
      </div>
      <div className="mt-16 flex justify-center">
        <button className="px-12 py-5 border-2 border-slate-900 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-900 hover:text-white transition-all flex items-center gap-4 group">
          PREGLEDAJ VSE STORITVE <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
        </button>
      </div>
    </div>
  </section>
);

const WhyUsSection = () => (
  <section className="py-24 bg-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="flex flex-col lg:flex-row gap-16 items-center mb-20">
        <div className="lg:w-1/2">
          <p className="agency-gradient-text font-black text-xs uppercase tracking-[0.3em] mb-4">VAŠA KONKURENČNA PREDNOST</p>
          <h2 className="text-4xl lg:text-7xl font-black text-slate-900 uppercase tracking-tighter leading-none">
            ZAKAJ <br />
            <span className="agency-gradient-text italic pr-4">IZBRATI NAS?</span>
          </h2>
        </div>
        <div className="lg:w-1/2">
          <p className="text-lg text-slate-500 font-medium leading-relaxed">
            Nismo le še ena digitalna agencija. Smo ekipa, ki vaše poslovne cilje postavi na prvo mesto in z uporabo najnaprednejših tehnologij ustvari rezultate, ki jih lahko izmerite.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-full">
        {/* Main Bento Card */}
        <div className="md:col-span-8 bg-slate-900 rounded-[3rem] p-12 relative overflow-hidden group min-h-[400px] flex flex-col justify-end">
          <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200" alt="Team" className="w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
          </div>
          <div className="relative z-10">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full w-fit mb-6">
              <span className="text-[10px] font-black text-white uppercase tracking-widest leading-none">SKUPAJ DO VRHA</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-6 leading-tight">
              CELOSTNI PRISTOP, KI <span className="agency-gradient-text">GARANTIRA USPEH</span>
            </h3>
            <p className="text-white/60 font-medium max-w-xl">
              Od prve ideje do končne izvedbe in stalne optimizacije. Naš proces je zasnovan tako, da minimizira tveganja in maksimizira vašo prisotnost na trgu.
            </p>
          </div>
        </div>

        {/* Stats Card */}
        <div className="md:col-span-4 bg-slate-50 rounded-[3rem] p-12 flex flex-col justify-between border border-slate-100 group">
          <div className="space-y-12">
            {[
              { label: "PROJEKTOV", value: "250+", color: "text-primary" },
              { label: "POVEČANJE PRODAJE", value: "3x", color: "text-accent" },
              { label: "ZADOVOLJNIHH STRANK", value: "98%", color: "text-slate-900" }
            ].map((stat, i) => (
              <div key={i} className="group-hover:translate-x-2 transition-transform duration-300">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className={cn("text-5xl font-black tracking-tighter", stat.color)}>{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AI Focus Card */}
        <div className="md:col-span-4 bg-primary/5 border border-primary/10 rounded-[3rem] p-12 group hover:bg-primary/10 transition-colors">
          <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-8 shadow-sm">
            <Bot className="w-8 h-8 text-primary" />
          </div>
          <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter mb-4">AI INNOVATION</h4>
          <p className="text-sm text-slate-600 font-medium leading-relaxed">
            Vse naše rešitve so nadgrajene z uporabo umetne inteligence, kar vam omogoča avtomatizacijo in hitrost, ki je konkurenca ne more dohajati.
          </p>
        </div>

        {/* Support Card */}
        <div className="md:col-span-8 bg-slate-100 rounded-[3rem] p-12 flex flex-col md:flex-row gap-12 items-center group">
          <div className="md:w-1/2">
            <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter mb-4">BREZSKRBNA PODPORA</h4>
            <p className="text-sm text-slate-600 font-medium leading-relaxed mb-6">
              Nismo le izvajalci, ampak vaša razširjena ekipa. Na voljo smo vam za vsa vprašanja, tehnične posodobitve in strateške nasvete.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-slate-200">
                <Check className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-xs font-black text-slate-900 uppercase tracking-tight">ODZIVNOST &lt; 24H</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase">ZA VSE NUJNE PRIMERE</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl opacity-50 rounded-full"></div>
              <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800" alt="Support" className="w-48 h-48 rounded-full object-cover border-8 border-white shadow-2xl relative z-10" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const CaseStudies = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col items-center text-center mb-16 gap-6">
        <div>
          <p className="agency-gradient-text font-black text-xs uppercase tracking-[0.3em] mb-4">NAŠE DELO</p>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-tight">
            PROJEKTI, KI <span className="agency-gradient-text">ODMEVAJO</span>
          </h2>
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        {[
          { title: "ŽŠAM CELJE", category: "WEB & SEO", img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800" },
          { title: "ODEJA ŠKOFJA LOKA", category: "E-COMMERCE", img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800" },
          { title: "KÄRCHER KUŠLJAN", category: "MARKETING", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800" },
          { title: "GLOBAL LOGISTICS", category: "ENTERPRISE", img: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=800" }
        ].map((c, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative h-[500px] rounded-[2.5rem] overflow-hidden shadow-2xl cursor-pointer"
          >
            <img src={c.img} alt={c.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
            <div className="absolute bottom-0 left-0 p-10 text-white w-full">
              <p className="agency-gradient-text font-black text-[10px] uppercase tracking-[0.3em] mb-2">{c.category}</p>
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
      <div className="mt-16 flex justify-center">
        <button className="px-12 py-5 bg-slate-900 text-white rounded-full font-black text-xs uppercase tracking-[0.2em] hover:agency-gradient transition-all flex items-center gap-4 group shadow-xl hover:shadow-primary/20">
          PREGLEDAJ VSE PROJEKTE <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
        </button>
      </div>
    </div>
  </section>
);

const ProcessSection = () => (
  <section className="py-24 bg-slate-50 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(0,102,255,0.03)_0%,transparent_50%)]"></div>
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="flex flex-col items-center text-center mb-20">
        <p className="agency-gradient-text font-black text-xs uppercase tracking-[0.3em] mb-4">VAŠA POT DO USPEHA</p>
        <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter">
          KAKO <span className="agency-gradient-text pr-4">SODELUJEMO?</span>
        </h2>
        <p className="text-slate-500 mt-6 max-w-xl font-medium">
          Transparenten in preverjen proces, ki zagotavlja, da so vaši projekti izvedeni pravočasno, v okviru proračuna in nad pričakovanji.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { step: "01", title: "STRATEŠKI POSVET", desc: "Spoznamo vaše podjetje, cilje in izzive. Skupaj definiramo zmagovalno pot.", icon: MessageSquare },
          { step: "02", title: "NAČRTOVANJE", desc: "Pripravimo podroben načrt, arhitekturo in dizajn, ki bo navdušil vaše uporabnike.", icon: Compass },
          { step: "03", title: "VRHUNSKA IZVEDBA", desc: "Naši strokovnjaki oživijo projekt z uporabo najsodobnejših tehnologij in AI orodij.", icon: Cpu },
          { step: "04", title: "RAST & PODPORA", desc: "Projekt lansiramo in ga nenehno optimiziramo za doseganje maksimalnih rezultatov.", icon: TrendingUp }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:bg-gradient-to-br hover:from-white hover:to-blue-50 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2 transition-all duration-500 group"
          >
            <div className="flex justify-between items-start mb-8">
              <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-white transition-all duration-500">
                <item.icon className="w-7 h-7 text-primary transition-colors" />
              </div>
              <span className="text-4xl font-black text-primary/20 group-hover:agency-gradient-text transition-colors duration-500">{item.step}</span>
            </div>
            <h4 className="text-lg font-black text-slate-900 group-hover:agency-gradient-text uppercase tracking-tighter mb-4 transition-colors">{item.title}</h4>
            <p className="text-sm text-slate-500 leading-relaxed font-medium transition-colors">{item.desc}</p>
          </motion.div>
        ))}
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
        <div className="flex flex-col items-center text-center mb-20">
          <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">ZAUPANJE</p>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter">
            KAJ PRAVIJO <span className="agency-gradient-text">NAŠE STRANKE</span>
          </h2>
        </div>
        
        <div className="relative pt-4 overflow-hidden">
          <motion.div 
            animate={{ x: `-${currentPage * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex"
          >
            {[0, 1].map((page) => (
              <div key={page} className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12 min-w-full px-4 pb-12">
                {testimonials.slice(page * 8, page * 8 + 8).map((t: any, i) => (
                  <div 
                    key={i}
                    className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl transition-all relative group flex flex-col min-h-[420px] h-full hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500"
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
                    <p className="text-slate-600 mb-4 italic leading-relaxed text-sm relative z-10 flex-grow">{t.comment}</p>
                    <div className="flex items-center gap-4 mt-auto pt-4 border-t border-slate-50">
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

        <div className="mt-12 flex flex-col items-center gap-10">
          <div className="flex gap-4">
            <button 
              onClick={prev}
              className="w-16 h-16 rounded-full border-2 border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all group bg-white shadow-sm"
            >
              <ChevronLeft className="w-7 h-7 group-hover:scale-110 transition-transform" />
            </button>
            <button 
              onClick={next}
              className="w-16 h-16 rounded-full border-2 border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all group bg-white shadow-sm"
            >
              <ChevronRight className="w-7 h-7 group-hover:scale-110 transition-transform" />
            </button>
          </div>

          <div className="flex justify-center gap-3">
            {[0, 1].map((i) => (
              <button 
                key={i}
                onClick={() => setCurrentPage(i)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  currentPage === i ? "w-12 agency-gradient" : "w-3 bg-slate-200 hover:bg-slate-300"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const faqs = [
    {
      q: "Kako poteka začetek sodelovanja z vami?",
      a: "Vse se začne z brezplačnim spoznavnim sestankom, kjer analiziramo vaše trenutno stanje in cilje. Nato pripravimo konkretno strategijo in ponudbo, ki je popolnoma prilagojena vašim potrebam in proračunu."
    },
    {
      q: "Ali so vaše spletne strani optimizirane za hitrost in mobilne naprave?",
      a: "Brez izjeme. Vsaka stran, ki jo izdelamo, je 'mobile-first' in tehnično optimizirana za doseganje najvišjih ocen v hitrostnih testih (Google PageSpeed Insights), kar je ključno za boljšo uvrstitev v iskalnikih."
    },
    {
      q: "Ali poleg spletnih strani nudite tudi marketing in oglaševanje?",
      a: "Da, nudimo celostno podporo. Od SEO optimizacije do vodenja Google in Facebook oglasov. Naš cilj ni le izdelati stran, ampak poskrbeti, da ta stran vašemu podjetju dejansko prinaša nove stranke in prodajo."
    },
    {
      q: "Katere procese v podjetju lahko avtomatizirate?",
      a: "Avtomatiziramo lahko skoraj vse ponavljajoče se naloge: od avtomatskega zajema in obdelave povpraševanj, vodenja zalog, izdaje računov, do naprednih AI agentov, ki prevzamejo komunikacijo s strankami ali razvrščajo vaše dokumente."
    },
    {
      q: "Kakšna je cena vaših storitev?",
      a: "Vsak projekt je unikaten. Po uvodnem brezplačnem posvetu pripravimo ponudbo po meri, ki upošteva vaše specifične potrebe, obseg dela in želene rezultate."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="agency-gradient-text font-black text-xs uppercase tracking-[0.3em] mb-4">POGOSTA VPRAŠANJA</p>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter">
            VSE, KAR MORATE <span className="agency-gradient-text">VEDETI</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <Disclosure key={i} as="div" className="border border-slate-100 rounded-3xl overflow-hidden">
              {({ open }) => (
                <>
                  <Disclosure.Button className="flex w-full justify-between items-center px-8 py-6 text-left bg-slate-50/50 hover:bg-slate-50 transition-colors group">
                    <span className="font-black text-slate-800 text-sm uppercase tracking-tight flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-primary opacity-50 group-hover:opacity-100 transition-opacity" />
                      {faq.q}
                    </span>
                    {open ? (
                      <Minus className="w-5 h-5 text-primary flex-shrink-0" />
                    ) : (
                      <Plus className="w-5 h-5 text-slate-400 flex-shrink-0" />
                    )}
                  </Disclosure.Button>
                  <Transition
                    enter="transition duration-200 ease-out"
                    enterFrom="transform scale-95 opacity-0"
                    enterTo="transform scale-100 opacity-100"
                    leave="transition duration-150 ease-out"
                    leaveFrom="transform scale-100 opacity-100"
                    leaveTo="transform scale-95 opacity-0"
                  >
                    <Disclosure.Panel className="px-8 py-6 text-slate-500 text-sm font-medium leading-relaxed bg-white border-t border-slate-50">
                      {faq.a}
                    </Disclosure.Panel>
                  </Transition>
                </>
              )}
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactCTA = () => (
  <section className="py-24 bg-white px-6">
    <div className="max-w-7xl mx-auto">
      <div className="relative rounded-[4rem] overflow-hidden bg-slate-900 p-12 md:p-24 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,102,255,0.15)_0%,transparent_70%)]"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px]"></div>
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-accent/10 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="agency-gradient-text font-black text-xs uppercase tracking-[0.3em] mb-6">POSTANITE NAŠA NASLEDNJA USPEŠNA ZGODBA</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tighter leading-[1.1] mb-10">
            STE PRIPRAVLJENI NA <br />
            <span className="agency-gradient-text italic pr-4">NASLEDNJI KORAK?</span>
          </h2>
          <p className="text-white/60 text-lg md:text-xl font-medium mb-12 leading-relaxed">
            Ne glede na to, ali potrebujete novo spletno stran ali želite implementirati AI rešitve, smo tukaj, da vam pomagamo zmagati na spletu.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="w-full sm:w-auto px-12 py-5 agency-gradient text-white rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all">
              ZAČNIMO PROJEKT
            </button>
            <button className="w-full sm:w-auto px-12 py-5 bg-white/5 border border-white/10 text-white rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-white/10 transition-all">
              BREZPLAČEN POSVET
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <WhyUsSection />
      <ProcessSection />
      <CaseStudies />
      <Testimonials />
      <FAQSection />
      <ContactCTA />
    </>
  );
};

export default Home;
