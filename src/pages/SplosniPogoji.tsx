import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, FileText, Scale, Lock } from 'lucide-react';

export const SplosniPogoji = () => {
  return (
    <div className="pb-24">
      <section className="agency-gradient py-16 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">POGOJI POSLOVANJA / PRAVNO</p>
            <h1 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter mb-4 leading-none">
              SPLOŠNI <br />
              <span className="text-white/60">POGOJI.</span>
            </h1>
            <p className="text-white/50 font-bold uppercase tracking-widest text-xs">ZADNJA POSODOBITEV: 24. APRIL 2024</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 mt-20">
        <div className="bg-white rounded-[3rem] p-12 lg:p-20 shadow-xl border border-slate-50 relative">
          <div className="prose prose-slate max-w-none">
            <div className="flex items-center gap-4 mb-12 pb-8 border-b border-slate-50">
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary">
                    <Scale className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter m-0">PRAVNI OKVIR SODELOVANJA</h2>
            </div>

            <section className="mb-16">
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-3">
                    <span className="text-primary text-sm">01.</span> UVODNE DOLOČBE
                </h3>
                <p className="text-slate-500 font-medium leading-relaxed font-body">
                    Ti splošni pogoji urejajo pravno razmerje med agencijo Aithena (v nadaljevanju: izvajalec) in naročnikom digitalnih storitev. Vsako naročilo, potrjeno preko e-pošte ali s plačilom avansa, pomeni popolno strinjanje s tem dokumentom.
                </p>
            </section>

            <section className="mb-16">
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-3">
                    <span className="text-primary text-sm">02.</span> IZVEDBA PROJEKTA
                </h3>
                <p className="text-slate-500 font-medium leading-relaxed font-body">
                    Izvajalec se zavezuje projekte izvajati strokovno in v dogovorjenih rokih. Rok izvedbe se lahko podaljša v primeru zamud s strani naročnika (nepravočasna dostava vsebin, odložen feedback).
                </p>
            </section>

            <section className="mb-16">
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-3">
                    <span className="text-primary text-sm">03.</span> VAROVANJE INTELEKTUALNE LASTNINE
                </h3>
                <p className="text-slate-500 font-medium leading-relaxed font-body">
                    Vse idejne zasnove, koda in dizajn postanejo last naročnika šele po poravnavi vseh finančnih obveznosti do izvajalca. Do takrat so vsa gradiva last agencije Aithena in se ne smejo uporabljati brez izrecnega dovoljenja.
                </p>
            </section>

            <section className="mb-16">
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-3">
                    <span className="text-primary text-sm">04.</span> ZAUPNOST PODATKOV
                </h3>
                <p className="text-slate-500 font-medium leading-relaxed font-body">
                    Agencija se zavezuje, da bo vse prejete podatke varovala kot poslovno skrivnost. Vaša strategija, baze strank in interni procesi ostanejo med nami. Vedno.
                </p>
            </section>

            <div className="mt-20 p-10 bg-slate-50 rounded-[2rem] border border-slate-100 flex flex-col sm:flex-row items-center gap-8">
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm shrink-0">
                    <Lock className="w-8 h-8" />
                </div>
                <div>
                    <h4 className="font-black text-slate-900 uppercase tracking-tighter mb-2 pr-4">POTREBUJETE DODATNA POJASNILA?</h4>
                    <p className="text-slate-400 text-sm font-medium">Za vsa vprašanja glede pogojev nas lahko kontaktirate na <span className="text-primary font-bold">info@aithena.co</span>.</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplosniPogoji;
