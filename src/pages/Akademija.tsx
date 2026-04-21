import React from 'react';
import { motion } from 'motion/react';
import { Play, BookOpen, Award, ArrowRight, Star, Clock, User, Download, Plus } from 'lucide-react';

export const Akademija = () => {
  const courses = [
    { title: "MASTERCLASS: SEO STRATEGIJA 2024", type: "VIDEO TEČAJ", duration: "8h 15min", level: "NAPREDNI", students: "1.2k+", rating: 4.9, img: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=400" },
    { title: "FACEBOOK & INSTAGRAM ADS REEFINED", type: "E-BOOK + VIDEO", duration: "5h 45min", level: "SREDNJI", students: "850+", rating: 4.8, img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=400" },
    { title: "PSIHOLOGIJA PRODAJE NA SPLETU", type: "VIDEO TEČAJ", duration: "4h 20min", level: "ZAČETNI", students: "2.1k+", rating: 5.0, img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400" }
  ];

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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">IZOBRAŽEVANJE / KNOWLEDGE HUB</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-[1.1]">
              AITHENA <br />
              <span className="text-white/60">AKADEMIJA</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Prenos znanja iz prve bojne linije digitalnega marketinga. Praktični tečaji, ki spreminjajo teoretično znanje v realne poslovne rezultate.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-2 relative z-20">
        <div className="grid md:grid-cols-3 gap-10 mb-32">
          {[
            { icon: Play, title: "ON-DEMAND VIDEO", desc: "Dostopajte do premium video lekcij kadarkoli in kjerkoli, na vseh vaših napravah." },
            { icon: BookOpen, title: "ACTIONABLE GUIDES", desc: "Prenesite preverjene predloge, 'checklist-e' in operativne priročnike za takojšnjo uporabo." },
            { icon: Award, title: "CERTIFICATIONS", desc: "Pridobite uradni certifikat Aithena Akademije, ki potrjuje vaše strokovno usposobljenost." }
          ].map((f, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-xl hover:shadow-2xl transition-all group"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:-translate-y-2">
                <f.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tighter">{f.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">KATALOG ZNANJA</p>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">AKTUALNI MODULI</h2>
          </div>
          <div className="flex gap-4">
             <button className="px-6 py-3 rounded-full border-2 border-slate-100 text-xs font-black uppercase tracking-widest text-slate-400 hover:border-primary hover:text-primary transition-all">VSI TEČAJI</button>
             <button className="px-6 py-3 rounded-full border-2 border-slate-100 text-xs font-black uppercase tracking-widest text-slate-400 hover:border-primary hover:text-primary transition-all">BREZPLAČNO</button>
          </div>
        </div>

        <div className="grid gap-8 mb-32">
          {courses.map((c, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 lg:p-10 rounded-[3rem] border border-slate-50 shadow-lg hover:shadow-2xl transition-all flex flex-col lg:flex-row lg:items-center gap-10 group"
            >
              <div className="w-full lg:w-48 h-48 rounded-[2rem] overflow-hidden flex-shrink-0 shadow-lg">
                <img src={c.img} alt={c.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-grow">
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="bg-slate-50 text-slate-500 text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full">{c.type}</span>
                  <span className="bg-primary/5 text-primary text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full">{c.level}</span>
                </div>
                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-4 leading-tight group-hover:text-primary transition-colors">{c.title}</h3>
                <div className="flex flex-wrap gap-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">
                  <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> {c.duration}</div>
                  <div className="flex items-center gap-2"><User className="w-4 h-4" /> {c.students} UČENCEV</div>
                  <div className="flex items-center gap-2 text-amber-500"><Star className="w-4 h-4 fill-current" /> {c.rating} OCCENA</div>
                </div>
              </div>
              <div className="lg:pl-10 lg:border-l border-slate-100">
                <button className="bg-slate-900 text-white px-8 py-5 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-primary transition-all flex items-center justify-center gap-3 w-full group/btn shadow-xl">
                  PRIČNI Z UČENJEM <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-slate-900 rounded-[4rem] p-12 lg:p-24 relative overflow-hidden shadow-2xl">
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-3xl -mb-40 -mr-40 opacity-50"></div>
          <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
            <div className="text-white">
              <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter mb-8 leading-tight">ZDAJ JE ČAS, DA <br /><span className="agency-gradient-text text-white">POVEČATE SVOJO VREDNOST</span></h2>
              <p className="text-white/60 text-lg mb-10 leading-relaxed font-medium">Ne čakajte na prihodnost, ustvarite jo. Naročite se na naše novice in prejmite BREZPLAČEN vodič: "10 SEO strategij za leto 2024".</p>
              <form className="flex flex-col sm:flex-row gap-4">
                <input type="email" placeholder="vaš@email.si" className="flex-grow bg-white/5 border border-white/10 rounded-full px-8 py-5 text-white outline-none focus:border-primary transition-all" />
                <button className="bg-primary text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all shadow-xl flex items-center justify-center gap-2">
                  PREJMI VODIČ <Download className="w-4 h-4" />
                </button>
              </form>
            </div>
            <div className="hidden lg:grid grid-cols-2 gap-8">
               <div className="text-center">
                  <div className="text-5xl font-black text-white mb-2 tracking-tighter">15k+</div>
                  <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">DIPLOMANTOV</div>
               </div>
               <div className="text-center">
                  <div className="text-5xl font-black text-white mb-2 tracking-tighter">45+</div>
                  <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">STROKOVNJAKOV</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Akademija;
