import React from 'react';
import { motion } from 'motion/react';
import { Globe, ShoppingCart, Search, Facebook, Zap, Palette, Bot, MessageSquare, Camera, PenTool, Settings, PieChart, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';

const ServiceCard = ({ icon: Icon, title, description, items }: any) => (
  <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all group">
    <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
      <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
    </div>
    <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-4">{title}</h3>
    <p className="text-slate-500 mb-8 leading-relaxed">{description}</p>
    <ul className="space-y-4">
      {items.map((item: string, i: number) => (
        <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-700">
          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export const Services = () => {
  const allServices = [
    {
      icon: Globe,
      title: "Spletne storitve",
      description: "Celovite rešitve za vašo spletno prisotnost, od preprostih strani do kompleksnih sistemov.",
      items: ["Izdelava spletnih strani", "Izdelava spletnih trgovin", "Vzdrževanje spletnih strani", "Spletno gostovanje", "Tehnična podpora"]
    },
    {
      icon: Search,
      title: "Spletni marketing",
      description: "Povečajte svojo vidnost in prodajo na spletu s strateško načrtovanimi kampanjami.",
      items: ["Optimizacija spletnih strani (SEO)", "Google Ads oglaševanje", "Facebook oglaševanje", "Socialna omrežja", "Google Analitika"]
    },
    {
      icon: Palette,
      title: "Dizajn & Vsebina",
      description: "Kreativne rešitve, ki pritegnejo pozornost in gradijo zaupanje v vašo blagovno znamko.",
      items: ["Oblikovanje logotipov in CGP", "Slikovna & video vsebina", "Pisanje vsebin (Tekstopisje)", "Grafično oblikovanje"]
    },
    {
      icon: Bot,
      title: "AI & Avtomatizacija",
      description: "Uporabite moč umetne inteligence za optimizacijo vaših poslovnih procesov.",
      items: ["AI Chatboti", "Avtomatizacija procesov", "AI Agenti", "AI Integracije po meri"]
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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">ALTHENA SOLUTIONS</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-tight">
              NAŠE <br />
              <span className="text-white/60">STORITVE</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Vse, kar vaše podjetje potrebuje za preboj in prevlado v digitalnem svetu, na enem mestu.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-2 relative z-20">
        <div className="grid md:grid-cols-2 gap-10">
          {allServices.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <ServiceCard {...s} />
            </motion.div>
          ))}
        </div>

        <section className="mt-32 bg-slate-50 rounded-[3rem] py-24 px-12 border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-agency-gradient opacity-20"></div>
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">ZAKAJ ALTHENA?</p>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-16">PREDNOSTI SODELOVANJA</h2>
            <div className="grid sm:grid-cols-3 gap-12">
              {[
                { icon: Zap, title: "HITROST", desc: "Bliskovito nalaganje strani za boljšo konverzijo." },
                { icon: ShieldCheck, title: "VARNOST", desc: "Najvišja stopnja zaščite vaših digitalnih sredstev." },
                { icon: PieChart, title: "REZULTATI", desc: "Merljivi uspehi, ki temeljijo na realnih podatkih." }
              ].map((f, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-8 border border-slate-100">
                    <f.icon className="w-10 h-10 text-primary" />
                  </div>
                  <h4 className="text-lg font-black text-slate-900 mb-3 uppercase tracking-tighter">{f.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;
