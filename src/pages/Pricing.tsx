import React from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight, Zap, Target, ShoppingBag, MessageCircle } from 'lucide-react';

const PricingCard = ({ title, price, features, recommended, icon: Icon, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className={`bg-white p-12 rounded-[3.5rem] shadow-xl border-2 transition-all duration-500 hover:shadow-2xl relative flex flex-col group ${recommended ? 'border-primary' : 'border-slate-50 hover:border-primary/20'}`}
  >
    {recommended && (
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
        BEST VALUE
      </div>
    )}
    <div className={`w-16 h-16 rounded-2xl mb-8 flex items-center justify-center transition-colors ${recommended ? 'bg-primary text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-primary/10 group-hover:text-primary'}`}>
      <Icon className="w-8 h-8" />
    </div>
    <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-2">{title}</h3>
    <div className="mb-10">
      <div className="flex items-baseline gap-1">
        <span className="text-slate-400 text-sm font-bold uppercase tracking-widest mr-2">OD</span>
        <span className="text-5xl font-black text-slate-900 agency-gradient-text">{price}€</span>
      </div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-2">ENKRATNI VLOŽEK</p>
    </div>
    <ul className="space-y-5 mb-12 flex-grow">
      {features.map((f: string, i: number) => (
        <li key={i} className="flex items-start gap-4 text-sm text-slate-600 font-medium">
          <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
            <Check className="w-3 h-3" />
          </div>
          {f}
        </li>
      ))}
    </ul>
    <button className={`w-full py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] transition-all shadow-lg ${recommended ? 'bg-slate-900 text-white hover:bg-primary' : 'bg-slate-50 text-slate-700 hover:bg-slate-200'}`}>
      IZBERI PAKET
    </button>
  </motion.div>
);

export const Pricing = () => {
  const plans = [
    {
      title: "STARTUP",
      price: "590",
      icon: Zap,
      features: ["Unikaten UI/UX dizajn", "Odzivna mobilna različica", "Hitra optimizacija", "Osnovno SEO orodje", "HTTPS varnostni certifikat"],
      recommended: false,
      delay: 0.1
    },
    {
      title: "BUSINESS",
      price: "1250",
      icon: Target,
      features: ["Vse iz Startup paketa", "Napreden CMS sistem", "Interaktivne animacije", "SEO Rank monitoring", "Google Analytics PRO", "Blog & Novice modul"],
      recommended: true,
      delay: 0.2
    },
    {
      title: "EQUITY",
      price: "1990",
      icon: ShoppingBag,
      features: ["Vse iz Business paketa", "Spletna trgovina (Shopify/Woo)", "Plačilni vmesniki (Stripe)", "Avtomatizacija zalog", "Mailchimp integracija", "6 mesecev vzdrževanja"],
      recommended: false,
      delay: 0.3
    }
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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">INVESTICIJA V RAST / CENIK</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-tight">
              TRANSPARENTNE <br />
              <span className="text-white/60">PONUDBE.</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Brez skritih stroškov, brez kompromisov pri kakovosti. Izberite svojo pot do digitalne dominance.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-4 relative z-20 grid md:grid-cols-3 gap-10">
        {plans.map((p, i) => (
          <PricingCard key={i} {...p} />
        ))}
      </div>

      <section className="mt-40 max-w-5xl mx-auto px-6">
        <div className="bg-slate-900 rounded-[3rem] p-12 lg:p-20 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">CUSTOM SOLUTION</p>
              <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter mb-8 leading-tight">POTREBUJETE <br /><span className="pr-4">REŠITEV PO MERI?</span></h2>
              <p className="text-white/60 text-lg mb-10 leading-relaxed font-medium">
                Vaše ambicije presegajo standardne pakete? Za kompleksne korporativne sisteme in unikatne digitalne produkte pripravimo individualno strategijo in ponudbo.
              </p>
              <button className="bg-primary text-white hover:bg-white hover:text-slate-900 px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl flex items-center gap-3 group">
                PRIDOBI PONUDBO PO MERI <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-6">
               <div className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 text-center">
                  <MessageCircle className="w-10 h-10 text-primary mx-auto mb-4" />
                  <h4 className="text-2xl font-black mb-1 tracking-tight">24h</h4>
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/40">ODZIVNI ČAS</p>
               </div>
               <div className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 text-center mt-10">
                <Target className="w-10 h-10 text-primary mx-auto mb-4" />
                  <h4 className="text-2xl font-black mb-1 tracking-tight">1:1</h4>
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/40">PODPORA</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-32 text-center">
        <p className="text-slate-400 text-xs font-bold">Vse cene so v EUR in ne vključujejo DDV (razen če je navedeno drugače).</p>
      </div>
    </div>
  );
};

export default Pricing;
