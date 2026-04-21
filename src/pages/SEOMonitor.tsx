import React from 'react';
import { motion } from 'motion/react';
import { Search, BarChart2, Bell, Globe, ArrowRight, Check, ShieldCheck, Zap, Activity } from 'lucide-react';

export const SEOMonitor = () => {
  return (
    <div className="pb-24">
      <section className="agency-gradient py-16 lg:py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">PROPRIETARY TECH / ANALITIKA</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-none">
              SEO <br />
              <span className="text-white/60">MONITOR.</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Ekskluzivno orodje za Aithena naročnike. Spremljajte svojo digitalno prevlado v realnem času.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 mt-32">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-40">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">MOČ PODATKOV</p>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-8 leading-tight">POPOLNA KONTROLA NAD <br />ISKALNIMI REZULTATI</h2>
            <p className="text-slate-500 mb-10 leading-relaxed text-lg font-medium">
              SEO Monitor ni le še eno orodje za rankanje. Gre za inteligenten sistem, ki analizira algoritmične premike in vam svetuje, kje so vaše priložnosti za rast.
            </p>
            <ul className="space-y-6">
              {[
                "PRECIZNO SLEDENJE LOKALNIM IN GLOBALNIM UVRSTITVAM",
                "AVTOMATIZIRANA ANALIZA KONKURENČNIH PREMIKOV",
                "INTELIGENTNA OBVESTILA O PADCIH IN SKOKIH",
                "ZGODOVINSKI ARHIV ZA DOLGORMERNO STRATEGIJO",
                "DIREKTNA INTEGRACIJA Z GOOGLE SEARCH CONSOLE"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-slate-900 font-black text-xs uppercase tracking-widest">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 p-10 lg:p-12 rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/5 relative"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 agency-gradient rounded-full blur-3xl opacity-20"></div>
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-white font-black uppercase tracking-tighter block leading-none">REAL-TIME DATA</span>
                  <span className="text-white/30 text-[9px] font-bold uppercase tracking-widest">AITHENA MONITOR V3.0</span>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 bg-white/10 rounded-full" />
                <div className="w-2.5 h-2.5 bg-white/10 rounded-full" />
                <div className="w-2.5 h-2.5 bg-white/10 rounded-full" />
              </div>
            </div>
            <div className="space-y-6">
              {[
                { label: "IZDELAVA SPLETNIH STRANI", pos: "1", trend: "+2", color: "text-green-400" },
                { label: "SEO OPTIMIZACIJA LJUBLJANA", pos: "1", trend: "0", color: "text-white/20" },
                { label: "DIGITALNA AGENCIJA SLOVENIJA", pos: "2", trend: "0", color: "text-white/20" },
                { label: "NAČRTOVANJE DIGITALNE STRATEGIJE", pos: "3", trend: "-1", color: "text-red-400" }
              ].map((k, i) => (
                <div key={i} className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/[0.08] transition-all">
                  <span className="text-white/80 text-xs font-bold uppercase tracking-widest">{k.label}</span>
                  <div className="flex gap-8 items-center">
                    <span className="text-primary font-black text-lg">#{k.pos}</span>
                    <span className={`text-[10px] font-black ${k.color}`}>{k.trend}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 pt-10 border-t border-white/5 flex justify-center">
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full agency-gradient"></div>
                </div>
            </div>
          </motion.div>
        </div>

        <div className="bg-slate-50 rounded-[4rem] p-16 lg:p-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
          <div className="relative z-10 max-w-2xl mx-auto">
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-primary mx-auto mb-10 shadow-xl">
                <Zap className="w-10 h-10" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-black text-slate-900 uppercase tracking-tighter mb-8">BREZPLAČNO ZA NAROČNIKE</h2>
              <p className="text-slate-500 mb-12 font-medium leading-relaxed font-body">
                Vsi naši partnerji, ki so naročniki na paket SEO optimizacije, prejmejo polni dostop do orodja brez doplačila. Pridobite vpogled, ki ga vaša konkurenca nima.
              </p>
              <button className="bg-slate-900 text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-primary transition-all shadow-xl flex items-center gap-3 mx-auto">
                AKTIVIRAJ MOJ DOSTOP <ArrowRight className="w-4 h-4" />
              </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SEOMonitor;
