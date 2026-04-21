import React from 'react';
import { motion } from 'motion/react';
import { Type, FileText, Search, Target, Check, ArrowRight, Quote } from 'lucide-react';

export const Tekstopisje = () => {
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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">STORITVE / COPYWRITING</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-tight">
              BESEDE, KI <br />
              <span className="text-white/60">PRODAJAJO</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Besede niso le črke na papirju. So most med vašim izdelkom in kupčevo željo. Pišemo vsebine, ki prepričajo in spremijo obiskovalce v zveste stranke.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-2 relative z-20">
        <div className="bg-white rounded-[3rem] shadow-2xl p-12 lg:p-20 grid lg:grid-cols-2 gap-20 items-center mb-32 border border-slate-100">
          <div className="relative order-2 lg:order-1">
             <div className="bg-slate-50 p-12 lg:p-16 rounded-[2.5rem] border border-slate-100 italic text-slate-700 text-xl leading-relaxed shadow-inner relative overflow-hidden group">
                <Quote className="absolute -top-6 -left-6 w-24 h-24 text-primary/5 group-hover:text-primary/10 transition-colors" />
                "Dobra vsebina ni tista, ki lepo zveni, ampak tista, ki doseže svoj namen - naj bo to klik, prijava na e-novice ali neposreden nakup."
                <div className="mt-8 not-italic flex items-center gap-4">
                  <div className="w-12 h-1 token bg-primary rounded-full"></div>
                  <span className="font-black text-xs uppercase tracking-widest text-slate-400">Head of Content, Aithena</span>
                </div>
             </div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">MOČ KOMUNIKACIJE</p>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-8 leading-tight">
              VSEBINA JE <br />
              <span className="agency-gradient-text">GORIVO POSLA</span>
            </h2>
            <p className="text-slate-500 mb-10 leading-relaxed text-lg">
              V dobi informacijskega hrupa je ključno, da vaše sporočilo prodre skozi množico. Naši copywriterji združujejo kreativno pisanje s psihologijo prodaje in SEO tehničnim znanjem.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              {[
                "Conversion Copywriting",
                "SEO članki za bloge",
                "Storytelling za brande",
                "Prodajni lijaki (E-mail)",
                "Social Media vsebine",
                "Lektoriranje in ton glasu"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-700 font-bold text-sm">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  {item}
                </div>
              ))}
            </div>
            <button className="bg-slate-900 text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-primary transition-all flex items-center gap-3 group shadow-xl">
              NAROČITE ANALIZO VSEBINE <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
        </div>

        <div className="text-center mb-20">
          <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">NAŠ PRISTOP</p>
          <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">BESEDILA Z REZULTATI</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mb-32">
          {[
            { icon: Search, title: "SEO STRATEGIJA", desc: "Besedila ne pišemo le za ljudi, temveč tudi za algoritme. Zagotavljamo visoko uvrstitev na Googlu brez izgube kakovosti." },
            { icon: Target, title: "PSIHOLOGIJA PRODAJE", desc: "Uporabljamo preverjene tehnike vplivanja, ki vodijo obiskovalca do cilja na nevsiljiv in prepričljiv način." },
            { icon: FileText, title: "TONE OF VOICE", desc: "Vsaka znamka potrebuje svoj glas. Poskrbimo, da bo vaša komunikacija konsistentna, prepoznavna in strokovna." }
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
              PIŠIMO VAŠO <br />
              <span className="text-white/60">ZGODBO O USPEHU</span>
            </h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
              Zmanjšajte stopnjo odboja in povečajte prodajo z besedili, ki jih je nemogoče spregledati.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-white text-primary hover:bg-slate-100 px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-2xl">
                NAROČI COPYWRITING
              </button>
              <button className="bg-transparent border-2 border-white/30 hover:border-white text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all">
                PREBERI BLOG
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tekstopisje;
