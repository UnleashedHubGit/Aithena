import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, Clock, Hash, Plus } from 'lucide-react';

const BlogCard = ({ title, excerpt, date, author, img, category, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="group bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-50 hover:shadow-2xl transition-all flex flex-col h-full"
  >
    <div className="relative h-64 overflow-hidden">
      <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
      <div className="absolute top-6 left-6">
        <span className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em]">
          {category}
        </span>
      </div>
    </div>
    <div className="p-10 flex-grow flex flex-col">
      <div className="flex items-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">
        <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-primary" /> {date}</span>
        <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> 5 MIN BERANJA</span>
      </div>
      <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-4 line-clamp-2 leading-tight group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-slate-500 mb-8 line-clamp-3 text-sm leading-relaxed font-medium">{excerpt}</p>
      <div className="mt-auto pt-6 border-t border-slate-50">
        <a href="#" className="inline-flex items-center gap-3 text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] group-hover:gap-5 transition-all">
          PREBERI ČLANEK <ArrowRight className="w-4 h-4 text-primary" />
        </a>
      </div>
    </div>
  </motion.div>
);

export const Blog = () => {
  const posts = [
    { 
        title: "GENERATIVNA AI: KAKO PREOBLIKUJEMO OGLAŠEVANJE", 
        excerpt: "Spoznajte, kako Aithena uporablja napredne algoritme za ustvarjanje hiper-personaliziranih oglasnih vsebin, ki podirajo rekorde v konverzijah.", 
        date: "24. APRIL 2024", 
        author: "MARKO NOVAK", 
        category: "AI & TECH",
        img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" 
    },
    { 
        title: "SEO JE MRTEV, NAJ ŽIVI GEO (GENERATIVE ENGINE OPTIMIZATION)", 
        excerpt: "Tradicionalno iskanje se umika AI odgovorom. Pripravite svojo spletno stran na novo dobo vidnosti v iskalnikih prihodnosti.", 
        date: "18. APRIL 2024", 
        author: "ANA KOREN", 
        category: "STRATEGY",
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" 
    },
    { 
        title: "MINIMALIZEM V DIZAJNU: ZAKAJ JE MANJ VEČ ZA VAŠO PRODAJO", 
        excerpt: "Analitični vpogled v to, zakaj čiste linije in fokus na vsebino drastično zmanjšujejo stopnjo odboja in povečujejo zaupanje strank.", 
        date: "12. APRIL 2024", 
        author: "LUKA ZUPAN", 
        category: "DESIGN",
        img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800" 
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
            <p className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mb-6">ZNANJE IN TRENDI / BLOG</p>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-tight">
              DIGITALNI <br />
              <span className="text-white/60">VPOGLEDI</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Sledite najnovejšim premikom v industriji. Od AI revolucije do psihologije dizajna – vse na enem mestu.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-4 relative z-20 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {posts.map((p, i) => (
          <BlogCard key={i} {...p} delay={i * 0.1} />
        ))}
      </div>

      <div className="mt-24 flex flex-col items-center">
        <button className="group relative px-10 py-5 rounded-full bg-slate-100 text-slate-900 font-black text-xs uppercase tracking-[0.2em] overflow-hidden transition-all hover:bg-slate-900 hover:text-white shadow-xl">
          <span className="relative z-10 flex items-center gap-3">NALOŽI VEČ VSEBINE <Plus className="w-4 h-4" /></span>
        </button>
        <div className="mt-12 flex gap-4 overflow-x-auto pb-4 max-w-full px-6 no-scrollbar">
            {["MARKETING", "TEHNOLOGIJA", "DIZAJN", "POSLOVNI NASVETI", "AI"].map((tag, i) => (
                <button key={i} className="whitespace-nowrap px-6 py-2 rounded-full border border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:border-primary hover:text-primary transition-all">
                    # {tag}
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
