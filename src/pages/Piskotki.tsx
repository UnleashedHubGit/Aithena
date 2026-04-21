import React from 'react';
import { motion } from 'motion/react';
import { Cookie, ShieldCheck, Settings, Database } from 'lucide-react';

export const Piskotki = () => {
  return (
    <div className="pb-24">
      <section className="agency-gradient py-16 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">ZASEBNOST / PRIVACY</p>
            <h1 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter mb-4 leading-tight">
              SPLETNI <br />
              <span className="text-white/60">PIŠKOTKI.</span>
            </h1>
            <p className="text-white/50 font-bold uppercase tracking-widest text-xs">AITHENA DIGITAL EXPERIENCE</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 mt-20">
        <div className="bg-white rounded-[3rem] p-12 lg:p-20 shadow-xl border border-slate-50">
          <div className="prose prose-slate max-w-none">
            <div className="flex items-center gap-6 mb-16 pb-10 border-b border-slate-50">
              <div className="w-16 h-16 rounded-2xl agency-gradient flex items-center justify-center text-white shadow-lg">
                <Cookie className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter m-0">UPRAVLJANJE ZASEBNOSTI</h2>
                <p className="text-slate-400 font-bold text-xs uppercase tracking-widest m-0 mt-1">KAKO IN ZAKAJ UPORABLJAMO PIŠKOTKE</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-16 mb-20">
              <div>
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-3">
                    <span className="text-primary text-sm">01.</span> KAJ SO PIŠKOTKI?
                </h3>
                <p className="text-slate-500 font-medium leading-relaxed font-body">
                    Piškotki so miniaturne digitalne sledi, ki jih vaš brskalnik shrani ob obisku naše strani. Nam pomagajo, da si vas zapomnimo, vam pa, da je vaša izkušnja s strani Aithena hitrejša, bolj osebna in brezhibna.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-3">
                    <span className="text-primary text-sm">02.</span> VAŠA IZBIRA
                </h3>
                <p className="text-slate-500 font-medium leading-relaxed font-body">
                    Zasebnost je vaša pravica. Vedno lahko onemogočite piškotke v nastavitvah svojega brskalnika, vendar se zavedajte, da s tem določene interaktivne funkcije naše strani morda ne bodo delovale optimalno.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-8">TRANSPARENTEN SEZNAM PIŠKOTKOV</h3>
            <div className="overflow-hidden rounded-[2rem] border border-slate-50 shadow-inner">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="p-6 font-black text-[10px] uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100">IDENTIFIKATOR</th>
                    <th className="p-6 font-black text-[10px] uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100">NAMENSKA UPORABA</th>
                    <th className="p-6 font-black text-[10px] uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100">TRAJANJE</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-6 border-b border-slate-50 font-mono text-primary font-bold">_ga</td>
                    <td className="p-6 border-b border-slate-50 text-slate-600 font-medium">Globalno spremljanje metrik obiska preko Google Analytics.</td>
                    <td className="p-6 border-b border-slate-50 text-slate-400 font-bold">2 LETI</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-6 border-b border-slate-50 font-mono text-primary font-bold">_gid</td>
                    <td className="p-6 border-b border-slate-50 text-slate-600 font-medium">Unikatno razlikovanje med anonimnimi sejnimi uporabniki.</td>
                    <td className="p-6 border-b border-slate-50 text-slate-400 font-bold">24 UR</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-6 border-b border-slate-50 font-mono text-primary font-bold">consent_v2</td>
                    <td className="p-6 border-b border-slate-50 text-slate-600 font-medium">Shranjevanje vaše odločitve o sprejetju pogojev piškotkov.</td>
                    <td className="p-6 border-b border-slate-50 text-slate-400 font-bold">1 LETO</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-20 p-12 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mb-32 -mr-32"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-sm shrink-0">
                        <Settings className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h4 className="text-xl font-black uppercase tracking-tighter mb-2">SPREMEMBA NASTAVITEV?</h4>
                        <p className="text-white/60 font-medium m-0">Nastavitve piškotkov lahko kadarkoli ponastavite s klikom na gumb v nogi spletne strani ali v nastavitvah vašega brskalnika pod zavihkom 'Varnost in zasebnost'.</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Piskotki;
