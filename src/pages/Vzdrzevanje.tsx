import React from 'react';
import { motion } from 'motion/react';
import { Check, Shield, Zap, RefreshCw, Lock, LifeBuoy, ArrowRight } from 'lucide-react';

export const Vzdrzevanje = () => {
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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">STORITVE / TEHNIČNA PODPORA</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-tight">
              VZDRŽEVANJE <br />
              <span className="text-white/60">IN VARNOST</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Brezskrbno digitalno poslovanje. Mi skrbimo za tehnično brezhibnost, vi pa se posvetite širjenju svojega posla.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-2 relative z-20">
        <div className="bg-white rounded-[3rem] shadow-2xl p-12 lg:p-20 grid lg:grid-cols-2 gap-20 items-center mb-32 border border-slate-100">
          <div className="relative order-2 lg:order-1">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl relative z-10">
              <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200" alt="Technical Maintenance" className="w-full h-auto" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary rounded-full blur-3xl opacity-20"></div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">MIRNA POT</p>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-8 leading-tight">
              SPLETNA STRAN <br />
              <span className="agency-gradient-text">NIKOLI NE POČIVA</span>
            </h2>
            <p className="text-slate-500 mb-10 leading-relaxed text-lg">
              Tehnologija se razvija vsak dan, z njo pa tudi varnostna tveganja. Z našimi paketi vzdrževanja zagotovimo, da je vaša stran vedno posodobljena, varna in bliskovito hitra.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "24/7 Monitoring",
                "Dnevni Backupi",
                "Malware zaščita",
                "Sistemske posodobitve",
                "Optimizacija hitrosti",
                "Prioritetna podpora"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-700 font-bold text-sm">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  {item}
                </div>
              ))}
            </div>
            <button className="mt-12 bg-slate-900 text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-primary transition-all flex items-center gap-3 group shadow-xl">
              PREVERI PAKETE PODPORE <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
        </div>

        <div className="text-center mb-20">
          <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">VARNOSTNI STANDARD</p>
          <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">BREZKOMPROMISNA ZAŠČITA</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-32">
          {[
            { icon: Shield, title: "CYBER SECURITY", desc: "Zasčitimo vašo spletno stran pred DDoS napadi, zlonamerno kodo in nepooblaščenimi vpadi." },
            { icon: RefreshCw, title: "AUTO-POSODOBITVE", desc: "Redno posodabljanje vseh vtičnikov in jedra sistema v nadzorovanem okolju brez izpadov." },
            { icon: Zap, title: "PERFORMANCE FIX", desc: "Redno čiščenje baze podatkov in predpomnilnika za ohranjanje maksimalne hitrosti nalaganja." },
            { icon: Lock, title: "TOTAL BACKUP", desc: "Vaši podatki so shranjeni na več ločenih lokacijah, kar omogoča takojšnjo povrnitev ob morebitni napaki." },
            { icon: LifeBuoy, title: "EXPERT ASSISTANCE", desc: "Ko potrebujete pomoč, so naši strokovnjaki na voljo v nekaj minutah, ne dneh." },
            { icon: Check, title: "COMPLIANCE", desc: "Zagotavljanje skladnosti z GDPR zakonodajo in varnostnimi certifikati (SSL)." }
          ].map((f, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
                <f.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-lg font-black text-slate-900 mb-4 uppercase tracking-tighter">{f.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="agency-gradient rounded-[3rem] p-12 lg:p-24 text-white text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter mb-8 leading-tight">
              ZAGOTOVITE SI <br />
              <span className="text-white/60">BREZSKRBNOST</span>
            </h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
              Ne prepuščajte varnosti naključju. Pridružite se več kot 100 podjetjem, ki nam zaupajo svojo digitalno varnost.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-white text-primary hover:bg-slate-100 px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-2xl">
                NAROČI VZDRŽEVANJE
              </button>
              <button className="bg-transparent border-2 border-white/30 hover:border-white text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all">
                POKLIČI PODPORO
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vzdrzevanje;
