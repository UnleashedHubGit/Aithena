import React from 'react';
import { motion } from 'motion/react';
import { Users, Target, Rocket, Lightbulb, ShieldCheck, Heart, ArrowRight } from 'lucide-react';

export const About = () => {
  return (
    <div className="pb-24">
      <section className="agency-gradient py-20 lg:py-32 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">SPOZNAJTE NAŠO POT / KDO SMO</p>
            <h1 className="text-5xl lg:text-8xl font-black uppercase tracking-tighter mb-8 leading-none">
              NAŠA <br />
              <span className="text-white/60">ZGODBA</span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed font-medium">
              Vsak uspeh se začne z vizijo. In z vprašanjem: kako lahko digitalni svet spremenimo v vašo največjo prednost?
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-[3.5rem] shadow-2xl p-12 lg:p-24 grid lg:grid-cols-2 gap-20 items-center mb-32 border border-slate-100">
          <div>
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">ZAČETEK IN VIZIJA</p>
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter mb-8 leading-tight">
              KREIRAMO <br />
              <span className="agency-gradient-text">Z NAVDIHOM</span>
            </h2>
            <p className="text-slate-500 mb-8 leading-relaxed text-xl italic font-medium">
              "Digitalni svet niso le kode in slikovne točke, ampak prostor, kjer se uresničujejo poslovne sanje."
            </p>
            <div className="space-y-6 text-slate-500 text-lg leading-relaxed">
              <p>
                Agencija Aithena se je rodila iz preproste ideje: ponuditi trgu nekaj več kot le 'standardne' digitalne storitve. Želeli smo ustvariti prostor, kjer se tehnološka dovršenost sreča s strateško prodornostjo.
              </p>
              <p>
                Danes nismo več le ekipa strokovnjakov; smo strateški partnerji, ki dihajo z vašim podjetjem. Naša pot od prve vrstice kode do upravljanja kompleksnih digitalnih ekosistemov je bila tlakovana z nenehnim učenjem in željo po premikanju meja.
              </p>
              <p>
                Združujemo napredno podatkovno analitiko, psihologijo potrošnika in umetno inteligenco, da ustvarimo digitalne izkušnje, ki ne le delujejo, ampak navdušujejo.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-10 py-10 border-y border-slate-100 my-10">
              <div>
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-4xl font-black text-slate-900 mb-2">16+</motion.div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">LET REVOLUCIJE</div>
              </div>
              <div>
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-4xl font-black text-slate-900 mb-2">500+</motion.div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">USPEŠNIH ZGODB</div>
              </div>
            </div>
            <button className="bg-slate-900 text-white px-12 py-6 rounded-full font-black text-xs uppercase tracking-widest hover:bg-primary transition-all flex items-center gap-4 group shadow-xl hover:shadow-primary/20">
              POSTANITE DEL ZGODBE <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
          <div className="relative">
            <div className="rounded-[4rem] overflow-hidden shadow-2xl relative z-10 aspect-[4/5] border-8 border-white">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200" alt="Aithena Strategic Meeting" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] agency-gradient rounded-full opacity-5 blur-[120px]"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-32">
          <div className="bg-slate-900 rounded-[3.5rem] p-12 lg:p-20 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-125"></div>
            <h3 className="text-3xl font-black uppercase tracking-tighter mb-8 relative z-10 pr-4">KAJ POČNEMO?</h3>
            <div className="space-y-6 relative z-10 text-white/70 text-lg leading-relaxed">
              <p>
                Ne izdelujemo le spletnih strani. Gradimo digitalne prodajne sisteme. Naš pristop temelji na treh stebrih:
              </p>
              <ul className="space-y-4 font-bold text-white uppercase text-sm tracking-widest">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  STRATEŠKO NAČRTOVANJE
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  VRHUNSKA IZVEDBA
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  OPTIMIZACIJA NA PODLAGI PODATKOV
                </li>
              </ul>
            </div>
          </div>
          <div className="bg-slate-50 rounded-[3.5rem] p-12 lg:p-20 border border-slate-100 flex flex-col justify-center">
            <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-8 pr-4">ZAKAJ AITHENA?</h3>
            <p className="text-slate-500 text-lg leading-relaxed mb-8">
              Ime <strong>Aithena</strong> združuje moč umetne inteligence (AI) in modrosti boginje Atene. Verjamemo, da je prihodnost v sinergiji med tehnologijo in človeško intuicijo.
            </p>
            <p className="text-slate-500 text-lg leading-relaxed">
              V svetu, kjer so vsi procesi avtomatizirani, mi ohranjamo osebni pristop in kreativno iskro. To je tisto, kar naše stranke loči od njihove konkurence.
            </p>
          </div>
        </div>


        <div className="bg-slate-50 rounded-[4rem] p-12 lg:p-24 mb-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -mr-48 -mt-48 blur-3xl"></div>
          <div className="relative z-10">
            <div className="text-center mb-20">
              <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">V KAJ VERJAMEMO</p>
              <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">NAŠA JEDRNA NAČELA</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-12">
              {[
                { icon: Lightbulb, title: "RADOPRŠNOST", desc: "Nikoli se ne ustavimo pri prvem odgovoru. Vedno iščemo 'zakaj' in 'kako bolje'." },
                { icon: ShieldCheck, title: "INTEGRITETA", desc: "Poštenost do strank in nas samih je temelj, na katerem gradimo vse naše odnose." },
                { icon: Rocket, title: "EKSEKUCIJA", desc: "Ideje so poceni. Mi se osredotočamo na brezhibno izvedbo, ki prinaša rezultate." }
              ].map((v, i) => (
                <div key={i} className="group">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:-translate-y-2">
                    <v.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-xl font-black text-slate-800 mb-4 uppercase tracking-tighter">0{i + 1}. {v.title}</h4>
                  <p className="text-slate-500 leading-relaxed text-sm">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
