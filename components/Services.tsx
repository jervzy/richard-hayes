
import React from 'react';
import { IMAGES } from '../constants';

const ServiceCard: React.FC<{ title: string; text: string; image: string; tag: string; delayClass?: string }> = ({ title, text, image, tag, delayClass = "" }) => (
  <div className={`reveal ${delayClass} group overflow-hidden bg-white flex flex-col h-full border border-gray-100 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-700 hover:-translate-y-2`}>
    <div className="relative aspect-[4/5] overflow-hidden">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
      />
      <div className="absolute top-6 left-6 z-20">
        <span className="bg-white/95 backdrop-blur-md text-[#4d4d4d] text-[9px] font-bold uppercase tracking-[0.3em] px-4 py-2 shadow-sm">
          {tag}
        </span>
      </div>
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-700" />
    </div>
    <div className="p-10 flex-grow">
      <h3 className="text-[#4d4d4d] text-lg font-bold uppercase tracking-[0.2em] mb-5 leading-snug group-hover:text-black transition-colors">{title}</h3>
      <p className="text-gray-500 leading-relaxed font-light text-sm">{text}</p>
    </div>
    <div className="px-10 pb-10">
        <div className="h-0.5 w-0 group-hover:w-full bg-[#4d4d4d]/20 transition-all duration-700" />
    </div>
  </div>
);

const Services: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-gray-50 overflow-hidden">
      <div className="mb-20 reveal">
        <h2 className="text-[#4d4d4d] text-[10px] font-bold uppercase tracking-[0.5em] mb-4">What We Do</h2>
        <h3 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight italic">Our Specialties</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        <ServiceCard 
          tag="Spraying"
          title="Airless & HVLP Spraying"
          image={IMAGES.spraying}
          text="Factory-standard finishes on woodwork, kitchens, and built-in furniture. We deliver glass-smooth surfaces that are impossible to achieve with a brush."
        />
        <ServiceCard 
          tag="Interiors"
          title="High-End Wallpapering"
          image={IMAGES.wallpaper}
          delayClass="delay-200"
          text="Specialists in hanging luxury wall coverings, complex patterns, and large-scale murals with invisible seams and surgical precision."
        />
        <ServiceCard 
          tag="Protective"
          title="Exterior Restorations"
          image={IMAGES.exterior}
          delayClass="delay-400"
          text="Weather-proofing and masonry painting designed to last. We use premium breathable coatings that protect and beautify your home's facade."
        />
      </div>
    </section>
  );
};

export default Services;
