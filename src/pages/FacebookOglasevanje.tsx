import React from 'react';
import { motion } from 'motion/react';
import { Check, Facebook, Instagram, Users, Target, MessageSquare, BarChart, ArrowRight } from 'lucide-react';

export const FacebookOglasevanje = () => {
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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">STORITVE / SOCIALNA OMREŽJA</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-tight">
              META <br />
              <span className="text-white/60">ADVERTISING</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Bodite tam, kjer so vaši kupci najbolj aktivni. S kreativnimi Meta kampanjami (FB & IG) gradimo prepoznavnost in spodbujamo neposredno prodajo.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-2 relative z-20">
        <div className="bg-white rounded-[3rem] shadow-2xl p-12 lg:p-20 grid lg:grid-cols-2 gap-20 items-center mb-32 border border-slate-100">
          <div>
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">SOCIALNA DOMINIRANOST</p>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-8 leading-tight">
              KREATIVNOST, <br />
              <span className="agency-gradient-text">KI PRODAJA</span>
            </h2>
            <p className="text-slate-500 mb-10 leading-relaxed text-lg">
              Facebook in Instagram nista le omrežji za druženje, temveč najmočnejši orodji za ciljanje uporabnikov na podlagi njihovih strasti in vedenja. Mi poskrbimo, da vaša sporočila opazijo pravi ljudje.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "Targetiranje po zanimanjih",
                "Video oglasne kampanje",
                "Dinamični remarketing",
                "A/B testiranje kreativ",
                "Sledenje s Facebook Pixel",
                "Skaliranje donosnih oglasov"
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
              PREIZKUSITE NAŠO STRATEGIJO <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
          <div className="relative">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl relative z-10">
              <img src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=1200" alt="Meta Ads Performance" className="w-full h-auto" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent rounded-full blur-3xl opacity-20"></div>
          </div>
        </div>

        <div className="text-center mb-20">
          <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">META EKOSISTEM</p>
          <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">CELOVITA POKRITOST OMREŽIJ</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-32">
          {[
            { icon: Facebook, title: "FACEBOOK ADS", desc: "Zasežite pozornost najširšega nabora uporabnikov z natančno segmentacijo po demografiji in lokaciji." },
            { icon: Instagram, title: "INSTAGRAM REELS", desc: "Vstopite v svet vizualne estetike skozi Reels in Story oglase, ki navdihujejo k takojšnjemu ukrepanju." },
            { icon: Target, title: "LOOKALIKE PUBLIKE", desc: "S pomočjo strojnega učenja najdemo nove kupce, ki so najbolj podobni vašim obstoječim najboljšim strankam." },
            { icon: Users, title: "BUILDING COMMUNITIES", desc: "Ne le oglasi, temveč gradnja zaupanja in dolgoročne povezanosti z vašo blagovno znamko." },
            { icon: MessageSquare, title: "ENGAGEMENT", desc: "Spodbujamo interakcijo, ki povečuje organski doseg in znižuje skupni strošek oglaševanja." },
            { icon: BarChart, title: "ROI REPORTING", desc: "Jasno in razumljivo poročanje o tem, koliko dodatnega prometa in dobička so prinesli vaši oglasi." }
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
              DVIŽNITE SVOJO <br />
              <span className="text-white/60">SOCIALNO PRISOTNOST</span>
            </h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
              Dovolite nam, da vašo zgodbo povemo svetu na način, ki bo pritegnil, prepričal in prodal.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-white text-primary hover:bg-slate-100 px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-2xl">
                NAROČI STRATEGIJO
              </button>
              <button className="bg-transparent border-2 border-white/30 hover:border-white text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all">
                STOPITE V STIK
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacebookOglasevanje;
