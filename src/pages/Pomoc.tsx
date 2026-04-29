import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, MessageCircle, Phone, Mail, ChevronDown, Search, Plus, Minus, LifeBuoy } from 'lucide-react';

export const Pomoc = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const faqs = [
    { q: "KAKO POTEKA ZAČETEK SODELOVANJA?", a: "Vsak projekt začnemo z brezplačno 30-minutno strateško konzultacijo. Tam določimo vaše cilje, analiziramo trenutno stanje in ocenimo potreben vložek. Če se ujamemo, pripravimo podroben terminski plan in podpisemo pogodbo o sodelovanju." },
    { q: "ZAKAJ SO VAŠE CENE VIŠJE OD KONKURENCE?", a: "V AItheni ne prodajamo le spletnih strani, temveč poslovne rezultate. Naša ekipa vključuje vrhunske strokovnjake za UX, psihologijo prodaje in AI inženiring. Višja začetna investicija se povrne skozi bistveno višje stopnje konverzije in dolgoročno stabilnost vašega digitalnega nastopa." },
    { q: "ALI NUDITE GARANCIJO NA SVOJE STORITVE?", a: "Seveda. Vsem strankam nudimo 12-mesečno tehnično garancijo na brezhibno delovanje sistema. Pri SEO in oglaševanju pa se držimo vnaprej dogovorjenih KPI-jev (ključnih kazalnikov uspeha), ki jih mesečno poročamo." },
    { q: "KATERO TEHNOLOGIJO UPORABLJATE ZA RAZVOJ?", a: "Primarno se osredotočamo na moderen 'stack': React, Next.js in headless CMS sisteme za visoko-zmogljive rešitve. Za e-commerce pa smo specializirani za Shopify in WooCommerce, odvisno od specifičnih potreb in obsega vaše trgovine." }
  ];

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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">CENTRALNA PODPORA / POMOČ</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-none">
              CENTER ZA <br />
              <span className="text-white/60">PODPORO.</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Vprašanja so dobrodošla. Poiščite takojšnje odgovore ali se povežite z našimi strokovnjaki za direktno pomoč.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-2 relative z-20">
        <div className="grid md:grid-cols-3 gap-10 mb-32">
          <motion.div whileHover={{ y: -5 }} className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-xl text-center flex flex-col items-center group">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all">
              <Phone className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-black text-slate-900 mb-2 uppercase tracking-tighter">TELEFONSKA LINIJA</h4>
            <p className="text-slate-400 text-xs font-bold mb-6 uppercase tracking-widest">PON - PET, 8:00 - 16:00</p>
            <p className="text-primary font-black text-2xl tracking-tighter leading-none">070 743 718</p>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-xl text-center flex flex-col items-center group">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all">
              <Mail className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-black text-slate-900 mb-2 uppercase tracking-tighter">E-POŠTNI NASLOV</h4>
            <p className="text-slate-400 text-xs font-bold mb-6 uppercase tracking-widest">ODZIV V 24 URAH</p>
            <p className="text-primary font-black text-2xl tracking-tighter leading-none">info@althena.co</p>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-xl text-center flex flex-col items-center group">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all">
              <MessageCircle className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-black text-slate-900 mb-2 uppercase tracking-tighter">LIVE CHAT</h4>
            <p className="text-slate-400 text-xs font-bold mb-6 uppercase tracking-widest">TAKOJŠNJA REŠITEV</p>
            <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-primary transition-all shadow-xl">ZAČNI KLEPET</button>
          </motion.div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">REŠEVANJE DILEM</p>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">POGOSTA VPRAŠANJA</h2>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <motion.div 
                key={i} 
                initial={false}
                className="bg-white border border-slate-50 rounded-[2.5rem] shadow-lg overflow-hidden"
              >
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full px-10 py-8 flex items-center justify-between text-left group"
                >
                  <span className="font-black text-slate-900 text-lg uppercase tracking-tighter leading-tight group-hover:text-primary transition-colors">{faq.q}</span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${activeFaq === i ? 'bg-primary text-white rotate-180' : 'bg-slate-50 text-slate-400'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                       <div className="px-10 pb-10 text-slate-500 font-medium leading-relaxed font-body">
                          <p className="border-t border-slate-50 pt-8">{faq.a}</p>
                       </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-40 bg-slate-900 rounded-[4rem] p-12 lg:p-24 text-white relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
           <div className="flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">
              <div className="max-w-xl text-center lg:text-left">
                <div className="w-16 h-16 bg-white/5 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 mb-8 mx-auto lg:mx-0">
                  <LifeBuoy className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-3xl lg:text-4xl font-black uppercase tracking-tighter mb-6 leading-tight">ŠE VEDNO NISTE <br /><span className="pr-4">NAŠLI ODGOVORA?</span></h3>
                <p className="text-white/60 font-medium text-lg leading-relaxed">
                   Naša ekipa za podporo je na voljo, da podrobno pregleda vaš specifičen primer in ponudi operativne rešitve.
                </p>
              </div>
              <div className="flex flex-col gap-4 w-full lg:w-auto">
                <button className="bg-primary text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all shadow-xl">ODPRI SUPPORT TICKET</button>
                <p className="text-white/20 text-[10px] font-black uppercase text-center tracking-[0.2em]">POVPREČEN ČAS REŠEVANJA: 4H</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Pomoc;
