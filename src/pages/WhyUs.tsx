import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Target, 
  BarChart3, 
  Search, 
  MessageSquare, 
  Settings, 
  Users, 
  Rocket, 
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { cn } from '../lib/utils';

const FeatureCard = ({ icon: Icon, title, desc, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.8 }}
    className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all group"
  >
    <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 group-hover:agency-gradient transition-all">
      <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
    </div>
    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter mb-4">{title}</h3>
    <p className="text-slate-500 leading-relaxed font-medium">{desc}</p>
  </motion.div>
);

const ReasonSection = ({ number, title, sub, desc, points, img, reverse }: any) => (
  <section className={cn("py-24", reverse ? "bg-slate-50" : "bg-white")}>
    <div className="max-w-7xl mx-auto px-6">
      <div className={cn("grid lg:grid-cols-2 gap-20 items-center", reverse && "lg:flex-row-reverse")}>
        <div className={cn(reverse ? "lg:order-2" : "lg:order-1")}>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-6xl font-black text-primary/10 leading-none">{number}</span>
            <p className="agency-gradient-text font-black text-xs uppercase tracking-[0.3em]">{sub}</p>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-tight mb-8">
            {title}
          </h2>
          <p className="text-lg text-slate-500 font-medium leading-relaxed mb-10">
            {desc}
          </p>
          <div className="space-y-4">
            {points.map((p: string, i: number) => (
              <div key={i} className="flex items-start gap-3">
                <div className="mt-1">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <p className="text-slate-600 font-medium">{p}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={cn("relative", reverse ? "lg:order-1" : "lg:order-2")}>
          <div className="rounded-[3rem] overflow-hidden shadow-2xl relative z-10 aspect-square">
            <img src={img} alt={title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 agency-gradient opacity-10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  </section>
);

export const WhyUs = () => {
  return (
    <div>
      {/* Hero */}
      <section className="bg-slate-900 py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/10 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/4"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="agency-gradient-text font-black text-xs uppercase tracking-[0.4em] mb-8"
          >
            NAŠA FILOZOFIJA
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-8xl font-black text-white uppercase tracking-tighter leading-[0.85] mb-12"
          >
            ZAKAJ <br />
            <span className="agency-gradient-text italic pr-4">IZBRATI NAS?</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed font-medium mb-16"
          >
            Nismo le še ena agencija. Smo tisti, ki prinašajo rezultate takrat, ko vsi ostali obupajo. Združujemo znanstveni pristop, podatke in neustrašno tehnologijo.
          </motion.p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "LET IZKUŠENJ", value: "10+" },
              { label: "USPEŠNIH PROJEKTOV", value: "500+" },
              { label: "POVPREČNI ROAS", value: "8.2x" },
              { label: "ZADOVOLJNIH STRANK", value: "98%" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl"
              >
                <p className="text-3xl lg:text-4xl font-black text-white mb-2 tracking-tighter">{stat.value}</p>
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Reasons */}
      <ReasonSection 
        number="01"
        sub="TEHNOLOŠKA PREDNOST"
        title="IZKORIŠČAMO MOČ UMETNE INTELIGENCE"
        desc="Medtem ko drugi ugibajo, mi uporabljamo AI za analizo tisočih podatkovnih točk v realnem času. To nam omogoča hitrejše odločitve in večjo natančnost."
        points={[
          "Avtomatizirana optimizacija oglasnih kampanj",
          "AI generiranje vsebin, ki konvertirajo",
          "Prediktivna analitika za napovedovanje trendov",
          "Pametni chatboti za 24/7 podporo"
        ]}
        img="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200"
      />

      <ReasonSection 
        number="02"
        sub="CELOSTNA STRATEGIJA"
        title="VAŠE PODJETJE GLEDAMO KOT CELOTO"
        desc="Ne delamo le spletnih strani ali oglasov. Ustvarjamo ekosisteme, ki rastejo. Vsak element – od dizajna do tehnične optimizacije – služi vašemu končnemu cilju."
        points={[
          "End-to-end digitalna transformacija",
          "Integracija vseh digitalnih kanalov",
          "Fokus na LTV (Lifetime Value) stranke",
          "Stalna optimizacija uporabniške izkušnje"
        ]}
        img="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200"
        reverse
      />

      {/* Personal Approach Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-primary/5 rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative group">
              <div className="rounded-[3rem] overflow-hidden shadow-2xl relative z-10 transition-transform duration-700 group-hover:scale-[1.02]">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" alt="Personal partnership" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -top-10 -left-10 w-48 h-48 agency-gradient opacity-10 rounded-full blur-3xl animate-pulse"></div>
            </div>
            <div>
              <p className="agency-gradient-text font-black text-xs uppercase tracking-[0.3em] mb-4">LJUBEZEN DO DELA</p>
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-tight mb-8">
                VAŠA ZMAGA JE <span className="agency-gradient-text italic">NAŠA ZMAGA</span>
              </h2>
              <p className="text-lg text-slate-500 font-medium leading-relaxed mb-8">
                Eden izmed najpomembnejših razlogov, zakaj izbrati nas, je naš popolnoma oseben pristop. Z vami smo v vseh fazah projekta, upoštevamo vaše želje in nanje dodajamo naše bogate izkušnje.
              </p>
              <div className="space-y-6">
                {[
                  { title: "DOLGOROČNO PARTNERSTVO", desc: "Strank ne jemljemo kot številke. Verjamemo v gradnjo odnosov in rast, ki traja." },
                  { title: "BREZHIBNA IZVEDBA", desc: "Vse projekte gradimo od temeljev navzgor po najboljših praksah, da so stvari urejene pravilno in dolgoročno stabilne." },
                  { title: "DIREKTEN STIK", desc: "Zagotavljamo stalno komunikacijo in svetovanje, ki temelji na realnih podatkih in preteklih uspehih." }
                ].map((item, i) => (
                  <div key={i} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 hover:border-primary/20 transition-all group/item">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-2 group-hover/item:agency-gradient-text">{item.title}</h4>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-6xl font-black text-slate-900 uppercase tracking-tighter mb-4">DRUGE PREDNOSTI</h2>
            <p className="text-slate-500 font-medium max-w-2xl mx-auto">Majhne stvari, ki naredijo veliko razliko pri vašem poslovanju.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Zap}
              title="HITROST IZVEDBE"
              desc="Z uporabo AI orodij skrajšamo čas od ideje do lansiranja za do 50%."
              delay={0.1}
            />
            <FeatureCard 
              icon={Target}
              title="POPOLNA NATANČNOST"
              desc="Vsaka kampanja je lasersko usmerjena na vaše idealne stranke."
              delay={0.2}
            />
            <FeatureCard 
              icon={BarChart3}
              title="TRANSPARENTNOST"
              desc="V vsakem trenutku veste, kje je vaš denar in kakšne rezultate prinaša."
              delay={0.3}
            />
            <FeatureCard 
              icon={Cpu}
              title="SODOBNI STACK"
              desc="Uporabljamo le najnovejše tehnologije, ki zagotavljajo varnost in hitrost."
              delay={0.4}
            />
            <FeatureCard 
              icon={Users}
              title="EKIPA EKSPERTOV"
              desc="Za vsako področje imamo specializiranega strokovnjaka z izkušnjami."
              delay={0.5}
            />
            <FeatureCard 
              icon={Rocket}
              title="STALNA RAST"
              desc="Z vami smo na dolgi rok, nenehno iščemo nove priložnosti za rast."
              delay={0.6}
            />
          </div>
        </div>
      </section>

      {/* Finisher */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl lg:text-7xl font-black text-white uppercase tracking-tighter mb-10 leading-none">
            PRIPRAVLJENI ZA <span className="agency-gradient-text italic pr-4">PREOBRAZBO?</span>
          </h2>
          <p className="text-white/60 text-lg mb-12 font-medium">
            Če iščete agencijo, ki bo le 'naredila stran', nismo pravi za vas. Če pa iščete partnerja za resnično rast, smo pripravljeni.
          </p>
          <button className="agency-gradient text-white hover:scale-105 px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-2xl shadow-primary/20">
            ZAČNIMO DANES
          </button>
        </div>
      </section>
    </div>
  );
};

export default WhyUs;
