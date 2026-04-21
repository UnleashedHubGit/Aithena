import React from 'react';
import { motion } from 'motion/react';
import { PenTool, Palette, Layers, Image, Check, ArrowRight } from 'lucide-react';

export const Logotipi = () => {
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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">STORITVE / BRANDING</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-tight">
              VIZUALNA <br />
              <span className="text-white/60">IDENTITETA</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Ustvarjamo blagovne znamke z dušo. Od prepoznavnih logotipov do celovitih grafičnih priročnikov, ki vas ločijo od konkurence.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-2 relative z-20">
        <div className="bg-white rounded-[3rem] shadow-2xl p-12 lg:p-20 grid lg:grid-cols-2 gap-20 items-center mb-32 border border-slate-100">
          <div className="grid grid-cols-2 gap-6 order-2 lg:order-1">
            <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-50 aspect-square rounded-[2rem] flex items-center justify-center p-8 border border-slate-100 shadow-sm">
               <div className="w-24 h-24 agency-gradient rounded-full flex items-center justify-center text-white font-black text-4xl shadow-xl">A</div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-900 aspect-square rounded-[2rem] flex items-center justify-center p-8 shadow-xl">
               <div className="w-24 h-24 border-4 border-primary rounded-2xl flex items-center justify-center text-primary font-black text-4xl">A</div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="bg-primary/5 aspect-square rounded-[2rem] flex items-center justify-center p-8 border border-primary/20">
               <div className="w-24 h-24 bg-white rotate-45 flex items-center justify-center text-primary font-black text-4xl shadow-md"><span className="-rotate-45">A</span></div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="bg-white aspect-square rounded-[2rem] flex items-center justify-center p-8 border border-slate-100 shadow-sm">
               <div className="w-24 h-24 border-8 border-primary/10 rounded-full flex items-center justify-center text-primary font-black text-4xl">A</div>
            </motion.div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">MOČ SIMBOLA</p>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-8 leading-tight">
              VEČ KOT LE <br />
              <span className="agency-gradient-text">GRAFIČNI ZNAK</span>
            </h2>
            <p className="text-slate-500 mb-10 leading-relaxed text-lg">
              Logotip je obraz vašega podjetja. V agenciji Aithena združujemo kreativnost s strateškim razmišljanjem, da ustvarimo identiteto, ki komunicira vaše vrednote ob prvem pogledu.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "Unikaten konceptualni dizajn",
                "Definicija barvne psihologije",
                "Tipografska usklajenost",
                "Priprava knjige grafičnih standardov",
                "Optimizacija za digitalni in tiskani svet"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-bold text-sm">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <button className="bg-slate-900 text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-primary transition-all flex items-center gap-3 group shadow-xl">
              ZAHTEVAJTE DESIGN PONUDBO <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
        </div>

        <div className="text-center mb-20">
          <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">PROCES OBLIKOVANJA</p>
          <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">USTVARJAMO PREPOZNAVNO VIZIJO</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mb-32">
          {[
            { icon: PenTool, title: "STRATEŠKO RISANJE", desc: "Vsaka linija ima svoj namen. Naši dizajni niso nikoli naključni, temveč temeljijo na poglobljeni analizi vaše panoge." },
            { icon: Palette, title: "COLOR BRANDING", desc: "Izbiramo barvne palete, ki vzbujajo želena čustva pri vaših strankah in povečujejo prepoznavnost blagovne znamke." },
            { icon: Layers, title: "VEČSESTRANSKOST", desc: "Zagotavljamo, da vaš logotip deluje brezhibno na majhnih ikonah profilov kot tudi na velikih oglasnih panojih." }
          ].map((f, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-12 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
                <f.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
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
              OSVEŽITE SVOJ <br />
              <span className="text-white/60">VIZUALNI NASTOP</span>
            </h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
              Ali vaša trenutna podoba še odraža to, kar ste danes? Čas je za re-branding, ki bo navdušil trg.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-white text-primary hover:bg-slate-100 px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-2xl">
                NAROČI LOGO DIZAJN
              </button>
              <button className="bg-transparent border-2 border-white/30 hover:border-white text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all">
                BREZPLAČEN NASVET
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logotipi;
