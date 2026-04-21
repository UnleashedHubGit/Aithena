import React from 'react';
import { motion } from 'motion/react';
import { Check, ShoppingBag, CreditCard, Truck, RefreshCw, BarChart, ArrowRight, ShieldCheck } from 'lucide-react';

export const IzdelavaSpletnihTrgovin = () => {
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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">STORITVE / E-COMMERCE</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-tight">
              SPLETNE <br />
              <span className="text-white/60">TRGOVINE</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Zgradite prodajni stroj, ki nikoli ne spi. Naše e-commerce rešitve združujejo napredno tehnologijo s psihologijo prodaje za maksimalen donos.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-2 relative z-20">
        <div className="bg-white rounded-[3rem] shadow-2xl p-12 lg:p-20 grid lg:grid-cols-2 gap-20 items-center mb-32 border border-slate-100">
          <div className="relative order-2 lg:order-1">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl relative z-10">
              <img src="https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1200" alt="E-commerce Excellence" className="w-full h-auto" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary rounded-full blur-3xl opacity-20"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent rounded-full blur-3xl opacity-20"></div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">PRODAJA BREZ MEJA</p>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-8 leading-tight">
              VAŠA TRGOVINA, <br />
              <span className="agency-gradient-text">VAŠA USPEŠNA ZGODBA</span>
            </h2>
            <p className="text-slate-500 mb-10 leading-relaxed text-lg">
              Ne izdelujemo le trgovin, temveč celovite prodajne ekosisteme. Od enostavnih Shopify trgovin do kompleksnih WooCommerce rešitev in B2B portalov po meri.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "Avtomatizacija prodaje",
                "Varna plačila (Kartice, PayPal)",
                "Integracija z dostavo",
                "Upravljanje zalog",
                "Personaliziran UX",
                "Napredna analitika"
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
              PREGLEJTE NAŠE REFERENCE <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
        </div>

        <div className="text-center mb-20">
          <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">NAŠA TEHNOLOGIJA</p>
          <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">MOČ E-COMMERCE SISTEMA</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-32">
          {[
            { icon: ShoppingBag, title: "PRODAJNI LIJAK", desc: "Zasnova spletne trgovine, ki obiskovalca strateško vodi od zanimanja do zaključka nakupa." },
            { icon: CreditCard, title: "VARNA PLAČILA", desc: "Podpora za vse moderne načine plačevanja, vključno z Leanpay, Google Pay in kripto valutami." },
            { icon: Truck, title: "LOGISTIKA IN DOSTAVA", desc: "Popolna integracija s Pošto Slovenije, GLS, DPD in drugimi kurirskimi službami za avtomatsko tiskanje nalepk." },
            { icon: RefreshCw, title: "ERP SINHRONIZACIJA", desc: "Brezhibna povezava z vašimi računovodskimi programi (Pantheon, MetaKocka, Minimax) za avtomatizacijo računov." },
            { icon: BarChart, title: "PRODAJNA ANALITIKA", desc: "Spremljajte vsak cent naložbe z natančnim sledenjem konverzij in vedenja vaših kupcev." },
            { icon: ShieldCheck, title: "SKALABILNOST", desc: "Sistemi, ki brez težav prenašajo visoke obremenitev ob akcijah, kot je Black Friday." }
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
              ČAS JE ZA <br />
              <span className="text-white/60">POVEČANJE PRODAJE</span>
            </h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
              Izkoristite polni potencial spleta z digitalno trgovino, ki nudi vrhunsko izkušnjo vašim strankam.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-white text-primary hover:bg-slate-100 px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-2xl">
                BREZPLAČNA ANALIZA TRGOVINE
              </button>
              <button className="bg-transparent border-2 border-white/30 hover:border-white text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all">
                POŠLJI POVPRAŠEVANJE
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IzdelavaSpletnihTrgovin;
