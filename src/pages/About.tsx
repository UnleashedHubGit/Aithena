import React from 'react';
import { motion } from 'motion/react';
import { Users, Target, Rocket, Lightbulb, ShieldCheck, Heart, ArrowRight } from 'lucide-react';

export const About = () => {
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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">SPOZNAJTE NAS / KDO SMO</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-tight">
              EKIPA <br />
              <span className="text-white/60">AITHENA</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Smo več kot digitalna agencija. Smo vaš strateški partner, ki združuje kreativni kaos z inženirsko natančnostjo.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-2 relative z-20">
        <div className="bg-white rounded-[3rem] shadow-2xl p-12 lg:p-20 grid lg:grid-cols-2 gap-20 items-center mb-32 border border-slate-100">
          <div>
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">NAŠA FILOZOFIJA</p>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-8 leading-tight">
              KREIRAMO <br />
              <span className="agency-gradient-text">PRIHODNOST</span>
            </h2>
            <p className="text-slate-500 mb-6 leading-relaxed text-lg italic">
              "Verjamemo, da digitalni svet ne sme biti le vizualno privlačen, temveč mora biti predvsem uporaben in učinkovit."
            </p>
            <p className="text-slate-500 mb-6 leading-relaxed">
              Agencija Aithena je bila zasnovana z enim samim ciljem: premakniti meje digitalnega marketinga v regiji. Od skromnih začetkov do ekipe, ki danes upravlja milijonske proračune za oglaševanje, smo ostali zvesti svoji radovednosti.
            </p>
            <p className="text-slate-500 mb-10 leading-relaxed">
              Združujemo podatkovno analitiko, psihologijo potrošnika in napredne AI tehnologije, da vašemu podjetju zagotovimo prednost, ki je konkurenti ne morejo enostavno kopirati.
            </p>
            <div className="grid grid-cols-2 gap-8 py-8 border-y border-slate-100 mb-10">
              <div>
                <div className="text-3xl font-black text-slate-900 mb-1">16+</div>
                <div className="text-xs font-black uppercase tracking-widest text-slate-400">LET IZKUŠENJ</div>
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 mb-1">500+</div>
                <div className="text-xs font-black uppercase tracking-widest text-slate-400">PROJEKTOV</div>
              </div>
            </div>
            <button className="bg-slate-900 text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-primary transition-all flex items-center gap-3 group shadow-xl">
              DELAJTE Z NAMI <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
          <div className="relative">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl relative z-10 aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" alt="Aithena Agency Life" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -top-10 -left-10 w-48 h-48 agency-gradient rounded-full opacity-10 blur-3xl"></div>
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

        <div>
          <div className="text-center mb-20">
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">STROKOVNA JEDRA</p>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter font-black">VODSTVO AGENCIJE</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { name: "Marko Novak", role: "CEO & STRATEGY", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
              { name: "Ana Koren", role: "CREATIVE DIRECTOR", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" },
              { name: "Luka Zupan", role: "TECHNICAL LEAD", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400" },
              { name: "Maja Hribar", role: "HEAD OF UX", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400" }
            ].map((m, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="relative mb-6 rounded-[2.5rem] overflow-hidden aspect-square shadow-xl">
                  <img src={m.img} alt={m.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 w-full p-4 rounded-xl text-center">
                      <span className="text-white text-xs font-black uppercase tracking-widest">POGLEJ BIO</span>
                    </div>
                  </div>
                </div>
                <h4 className="text-lg font-black text-slate-900 mb-1 uppercase tracking-tighter">{m.name}</h4>
                <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">{m.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
