import React from 'react';
import { Building2, MapPin, Phone, Mail, FileText, ShieldCheck, Globe, CreditCard } from 'lucide-react';
import { motion } from 'motion/react';

export const Vizitka = () => {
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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">URADNI PODATKI / TRANSPARENTNOST</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-none">
              VIZITKA <br />
              <span className="text-white/60">PODJETJA</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Vsi uradni podatki o agenciji Aithena na enem mestu. Verjamemo v odprto in pošteno poslovanje.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 -mt-2 relative z-20">
        <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden">
          <div className="p-12 lg:p-16 border-b border-slate-50 bg-slate-50/30">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl agency-gradient flex items-center justify-center text-white shadow-lg">
                <Building2 className="w-8 h-8" />
              </div>
              <div>
                <p className="text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-1">IDENTITETA AGENCIJE</p>
                <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">AITHENA D.O.O.</h2>
              </div>
            </div>
          </div>
          <div className="p-12 lg:p-16 grid sm:grid-cols-2 gap-12 lg:gap-20">
            <div className="space-y-10">
              <div className="group">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 group-hover:text-primary transition-colors">POLNI NAZIV POSLOVNEGA SUBJEKTA</p>
                <p className="text-slate-900 font-black text-xl tracking-tight leading-tight">AITHENA, raziskave in razvoj digitalnih sistemov, d.o.o.</p>
              </div>
              <div className="group">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 group-hover:text-primary transition-colors">SEDEŽ IN UPRAVNA ENOTA</p>
                <p className="text-slate-800 font-bold text-lg">Montinjančevo naselje 18, 6276 Pobegi, Slovenija</p>
              </div>
              <div className="group">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 group-hover:text-primary transition-colors">ZAKONITI ZASTOPNIK</p>
                <p className="text-slate-800 font-bold text-lg">Marko Novak, direktor</p>
              </div>
            </div>
            <div className="space-y-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="group">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 group-hover:text-primary transition-colors">DAVČNA ŠTEVILKA</p>
                  <p className="text-slate-900 font-black text-lg">SI 89234105</p>
                  <p className="text-[9px] text-slate-300 font-bold uppercase mt-1">ZAVEZANCI ZA DDV</p>
                </div>
                <div className="group">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 group-hover:text-primary transition-colors">MATIČNA ŠTEVILKA</p>
                  <p className="text-slate-900 font-black text-lg">902345000</p>
                </div>
              </div>
              <div className="group">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 group-hover:text-primary transition-colors">OSNOVNI KAPITAL</p>
                <p className="text-slate-800 font-bold text-lg">25.000,00 EUR</p>
              </div>
              <div className="group">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 group-hover:text-primary transition-colors">DATUMP VPISA</p>
                <p className="text-slate-800 font-bold text-lg">15. maj 2010 v sodni register</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-8">
          <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary mb-6 shadow-inner">
              <Phone className="w-5 h-5" />
            </div>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">CENTRALNA LINIJA</p>
            <p className="text-slate-900 font-black tracking-tight">070 743 718</p>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary mb-6 shadow-inner">
              <Mail className="w-5 h-5" />
            </div>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">E-POŠTA</p>
            <p className="text-slate-900 font-black tracking-tight">info@aithena.co</p>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary mb-6 shadow-inner">
              <CreditCard className="w-5 h-5" />
            </div>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">TRANSAKCIJSKI RAČUN</p>
            <p className="text-slate-900 font-black tracking-tight">SI56 0000 0000 0000</p>
          </motion.div>
        </div>

        <div className="mt-20 p-12 lg:p-16 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
           <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10">
              <div className="w-20 h-20 bg-white/5 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 shadow-lg shrink-0">
                <ShieldCheck className="w-10 h-10 text-primary" />
              </div>
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-black uppercase tracking-tighter mb-2">CERTIFICIRANA KAKOVOST</h3>
                <p className="text-white/40 font-medium">Naša agencija deluje v skladu z najvišjimi panožnimi standardi in etičnim kodeksom digitalnega oglaševanja.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Vizitka;
