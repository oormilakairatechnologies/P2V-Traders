import Hero from '../components/Hero';
import About from '../components/About';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <div className="home-page-view">
      {/* 1. Hero Section - Midnight Navy (#080D24) */}
      <Hero />

      {/* 2. About Us Section - Ivory White (#FFFFF0) with 4 Stat Cards */}
      <About />

      {/* 3. Contact Us Section - Ivory White (#FFFFF0) */}
      <Contact />
    </div>
  );
}
