
import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import RHStandard from '../components/RHStandard';
import Gallery from '../components/Gallery';

const Home: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="animate-in fade-in duration-700">
      <Hero />
      <Services />
      <RHStandard />
      <Gallery />
    </main>
  );
};

export default Home;
