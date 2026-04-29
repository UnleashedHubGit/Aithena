import React from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Shield, Smartphone, BarChart, Users, ArrowRight } from 'lucide-react';

export const IzdelavaSpletnihStrani = () => {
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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">STORITVE / SPLETNE STORITVE</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-[1.1]">
              IZDELAVA <br />
              <span className="text-white/60">SPLETNIH STRANI</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Ustvarjamo digitalne izkušnje, ki ne le izgledajo vrhunsko, temveč prinašajo merljive rezultate in rasti vašega podjetja.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-2 relative z-20">
        <div className="bg-white rounded-[3rem] shadow-2xl p-12 lg:p-20 grid lg:grid-cols-2 gap-20 items-center mb-32 border border-slate-100">
          <div>
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">VAŠ DIGITALNI PRODAJALEC</p>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-8 leading-tight">
              ZAKAJ POTREBUJETE <br />
              <span className="agency-gradient-text pr-4">VRHUNSKO STRAN?</span>
            </h2>
            <p className="text-slate-500 mb-10 leading-relaxed text-lg">
              Vaša spletna stran je prvi stik stranke z vašim podjetjem. V agenciji Aithena vsak projekt načrtujemo s poudarkom na uporabniški izkušnji (UX), hitrosti in konverzijah.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "Unikaten dizajn",
                "Mobile-first pristop",
                "SEO optimizirano",
                "Bliskovita hitrost",
                "Enostaven CMS",
                "Varna koda"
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
              ZAHTEVAJ BREZPLAČEN POSVET <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
          <div className="relative">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl relative z-10">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200" alt="Web Development" className="w-full h-auto" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary rounded-full blur-3xl opacity-20"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent rounded-full blur-3xl opacity-20"></div>
          </div>
        </div>

        <div className="text-center mb-20">
          <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">NAŠ PRISTOP</p>
          <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">KLJUČNI ELEMENTI USPEHA</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-32">
          {[
            { icon: Zap, title: "HITROST DELOVANJA", desc: "Uporabljamo najnovejše tehnologije (React, Next.js) za zagotavljanje bliskovitega nalaganja strani." },
            { icon: Smartphone, title: "MOBILNA ODZIVNOST", desc: "Strani so primarno zasnovane za mobilne uporabnike, kar je ključno za SEO in uporabniško izkušnjo." },
            { icon: Shield, title: "VARNOST IN ZAŠČITA", desc: "Varnostni certifikati, redne posodobitve in varna koda so standard pri vsakem našem projektu." },
            { icon: BarChart, title: "NAPREDNA ANALITIKA", desc: "Spremljajte obisk in vedenje uporabnikov v realnem času za boljše poslovne odločitve." },
            { icon: Users, title: "UPORABNIŠKA IZKUŠNJA", desc: "Intuitivna navigacija in premišljen dizajn, ki vodi uporabnika do želenega cilja oz. nakupa." },
            { icon: Check, title: "TEHNIČNA PODPORA", desc: "Vedno smo vam na voljo za pomoč, vzdrževanje in nadgradnje vaše spletne rešitve." }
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
              STE PRIPRAVLJENI NA <br />
              <span className="text-white/60 pr-4">NOVO SPLETNO STRAN?</span>
            </h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
              Kontaktirajte nas za brezplačen posvet in ponudbo, prilagojeno vašim specifičnim potrebam in ciljem.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-white text-primary hover:bg-slate-100 px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-2xl">
                ZAHTEVAJ PONUDBO
              </button>
              <button className="bg-transparent border-2 border-white/30 hover:border-white text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all">
                POKLIČITE NAS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IzdelavaSpletnihStrani;
