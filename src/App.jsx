import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { FooterThree } from "./components/footer2";
import WhatsAppFloat from "./components/WhatsAppFloat";
import ScrollToTop from "./components/ScrollToTop";

import Hero from "./components/Hero";
import KnowSection from "./components/KnowSection";
import FounderSection from "./components/FounderSection";
import ProcessSection from "./components/ProcessSection";
import ProductsSection from "./components/ProductsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import { FaqTwo } from "./components/faq";
import { ContactUs } from "./components/contact_us";
import { MapOne } from "./components/MapOne";

import AboutPage from "./components/AboutPage";
import BlogPage from "./components/BlogPage";

function HomePage() {
  return (
    <main>
      <Hero />
      <ProductsSection />
      <ProcessSection />
      <KnowSection />
      <FounderSection />
      <TestimonialsSection />
      <MapOne />
      <FaqTwo />
      <ContactUs />
    </main>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
      </Routes>
      <FooterThree />
      <WhatsAppFloat />
    </>
  );
}

export default App;
