import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Facebook, Linkedin, Youtube, Instagram, Send, ArrowRight } from 'lucide-react';

export const Contact = () => {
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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">KONTAKT / POVPRAŠEVANJE</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-none">
              STOPITE V <br />
              <span className="text-white/60">STIK</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Imate vprašanje ali vizijo, ki jo želite uresničiti? Naša ekipa je pripravljena prisluhniti in ponuditi rešitve.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-2 relative z-20">
        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 bg-white rounded-[3rem] shadow-2xl p-12 lg:p-16 border border-slate-100">
            <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">PIŠITE NAM</p>
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-10">POŠLJITE SPOROČILO</h2>
            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">VAŠE IME</label>
                  <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-primary focus:bg-white outline-none transition-all font-medium text-slate-700" placeholder="Janez Novak" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">E-POŠTNI NASLOV</label>
                  <input type="email" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-primary focus:bg-white outline-none transition-all font-medium text-slate-700" placeholder="janez@podjetje.si" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">ZADEVA</label>
                <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-primary focus:bg-white outline-none transition-all font-medium text-slate-700" placeholder="Povpraševanje za digitalni marketing" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">VAŠE SPOROČILO</label>
                <textarea className="w-full px-6 py-5 rounded-3xl bg-slate-50 border border-slate-100 focus:border-primary focus:bg-white outline-none transition-all h-48 font-medium text-slate-700 resize-none" placeholder="Opišite vaše cilje in kako vam lahko pomagamo..."></textarea>
              </div>
              <button className="bg-slate-900 text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-primary transition-all flex items-center justify-center gap-3 group shadow-xl w-full md:w-auto">
                POŠLJI POVPRAŠEVANJE <Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 space-y-10">
            <div className="bg-white rounded-[3rem] shadow-xl p-12 border border-slate-100 h-full">
              <p className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4">INFO</p>
              <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-10">KJE NAS NAJDETE</h2>
              <div className="space-y-10">
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    <MapPin className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">NASLOV</h4>
                    <p className="text-slate-800 font-bold">Montinjančevo naselje 18,<br />6276 Pobegi</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    <Phone className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">TELEFON</h4>
                    <p className="text-slate-800 font-bold">+386 070 743 718</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    <Mail className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">EMAIL</h4>
                    <p className="text-slate-800 font-bold">info@aithena.co</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    <Clock className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">DELOVNI ČAS</h4>
                    <p className="text-slate-800 font-bold">Pon - Pet: 8:00 - 16:00</p>
                  </div>
                </div>
              </div>

              <div className="mt-16 pt-10 border-t border-slate-100">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">SLEDITE NAM</h4>
                <div className="flex gap-4">
                  {[Facebook, Linkedin, Youtube, Instagram].map((Icon, i) => (
                    <motion.a 
                      whileHover={{ scale: 1.1, y: -2 }}
                      key={i} 
                      href="#" 
                      className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-32 h-[500px] rounded-[3rem] overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 border border-slate-100 relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2768.123456789!2d14.48123456789!3d46.07123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDbCsDA0JzE2LjQiTiAxNMKwMjgnNTIuNCJF!5e0!3m2!1sen!2ssi!4v1234567890" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            title="Aithena Location Map"
          ></iframe>
          <div className="absolute bottom-10 left-10 bg-white p-8 rounded-3xl shadow-2xl hidden md:block border border-slate-100">
            <h4 className="text-lg font-black text-slate-900 mb-2 uppercase tracking-tighter">OBIŠČITE NAS</h4>
            <p className="text-slate-500 text-sm">Parkiranje je zagotovljeno pred vhodom.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
