import React from 'react';
import { motion } from 'motion/react';
import { Camera, Video, Film, Users, Check, ArrowRight } from 'lucide-react';

export const Fotografiranje = () => {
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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">STORITVE / VIZUALNA PRODUKCIJA</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-tight">
              FOTO IN <br />
              <span className="text-white/60">VIDEO</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Zgodbe, ki jih ne boste le videli, temveč tudi občutili. Profesionalna vizualna produkcija za blagovne znamke, ki želijo izstopati.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-2 relative z-20">
        <div className="bg-white rounded-[3rem] shadow-2xl p-12 lg:p-20 grid lg:grid-cols-2 gap-20 items-center mb-32 border border-slate-100">
          <div>
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">ESTETIKA IN KAKOVOST</p>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-8 leading-tight">
              AVTENTIČNOST <br />
              <span className="agency-gradient-text">JE KLJUČ</span>
            </h2>
            <p className="text-slate-500 mb-10 leading-relaxed text-lg">
              Stock fotografije so pozabljene v prejšnjem desetletju. Danes stranke iščejo resnične obraze, realne prostore in avtentične izdelke. Vaša vizualna vsebina mora odražati vašo vrhunskost.
            </p>
            <div className="space-y-4 mb-10">
              {[
                "Produktno fotografiranje za e-trgovine",
                "Korporativni portreti zaposlenih",
                "Snemanje cinematic predstavitvenih videov",
                "Video vsebine za TikTok in Instagram Reels",
                "Snemanje z dronom in 4K produkcija"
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
              DOGOVORITE SE ZA TERMIN <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
              <img src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=600" alt="High-end Photography" className="rounded-[2rem] shadow-lg w-full h-full object-cover" referrerPolicy="no-referrer" />
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=600" alt="Professional Video Production" className="rounded-[2rem] shadow-lg w-full h-full object-cover mt-12" referrerPolicy="no-referrer" />
            </motion.div>
          </div>
        </div>

        <div className="text-center mb-20">
          <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">PRODUKCIJSKI STANDARDI</p>
          <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">OSTRE SLIKE, VRHUNSKE ZGODBE</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mb-32">
          {[
            { icon: Camera, title: "FOTOGRAFIJA", desc: "Uporabljamo najsodobnejšo studijsko opremo za zajem detajlov, ki prepričajo kupca v kakovost vašega izdelka." },
            { icon: Video, title: "VIDEO KREATIVA", desc: "Zasnova in snemanje oglasnih videov, ki so optimizirani za različne formate socialnih omrežij (9:16, 16:9)." },
            { icon: Film, title: "POST-PRODUKCIJA", desc: "Napredna montaža, barvna korekcija in zvočna obdelava za doseganje filmskega izgleda vaših vsebin." }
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
              KAMERE SO <br />
              <span className="text-white/60">PRIPRAVLJENE</span>
            </h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
              Dovolite nam, da ujamemo dušo vašega podjetja in jo pokažemo svetu skozi vrhunski objektiv.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-white text-primary hover:bg-slate-100 px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-2xl">
                REŽIJA IN PONUDBA
              </button>
              <button className="bg-transparent border-2 border-white/30 hover:border-white text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all">
                NAŠ PORTFELJ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Fotografiranje;
