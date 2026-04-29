import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { References } from './pages/References';
import { SuccessStories } from './pages/SuccessStories';
import { WhyUs } from './pages/WhyUs';
import { Blog } from './pages/Blog';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { IzdelavaSpletnihStrani } from './pages/IzdelavaSpletnihStrani';
import { IzdelavaSpletnihTrgovin } from './pages/IzdelavaSpletnihTrgovin';
import { SEOOptimizacija } from './pages/SEOOptimizacija';
import { GoogleAds } from './pages/GoogleAds';
import { FacebookOglasevanje } from './pages/FacebookOglasevanje';
import { Vzdrzevanje } from './pages/Vzdrzevanje';
import { SplosniPogoji } from './pages/SplosniPogoji';
import { Piskotki } from './pages/Piskotki';
import { Akademija } from './pages/Akademija';
import { Pomoc } from './pages/Pomoc';
import { Vizitka } from './pages/Vizitka';
import { Logotipi } from './pages/Logotipi';
import { Fotografiranje } from './pages/Fotografiranje';
import { Tekstopisje } from './pages/Tekstopisje';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="storitve" element={<Services />} />
          <Route path="storitve/izdelava-spletnih-strani" element={<IzdelavaSpletnihStrani />} />
          <Route path="storitve/izdelava-spletnih-trgovin" element={<IzdelavaSpletnihTrgovin />} />
          <Route path="storitve/seo-optimizacija" element={<SEOOptimizacija />} />
          <Route path="storitve/google-ads" element={<GoogleAds />} />
          <Route path="storitve/facebook-oglasevanje" element={<FacebookOglasevanje />} />
          <Route path="storitve/vzdrzevanje" element={<Vzdrzevanje />} />
          <Route path="storitve/logotipi" element={<Logotipi />} />
          <Route path="storitve/fotografiranje" element={<Fotografiranje />} />
          <Route path="storitve/tekstopisje" element={<Tekstopisje />} />
          <Route path="reference" element={<References />} />
          <Route path="nase-zmage" element={<SuccessStories />} />
          <Route path="zakaj-mi" element={<WhyUs />} />
          <Route path="blog" element={<Blog />} />
          <Route path="o-nas" element={<About />} />
          <Route path="kontakt" element={<Contact />} />
          <Route path="splosni-pogoji" element={<SplosniPogoji />} />
          <Route path="piskotki" element={<Piskotki />} />
          <Route path="akademija" element={<Akademija />} />
          <Route path="pomoc" element={<Pomoc />} />
          <Route path="vizitka" element={<Vizitka />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
