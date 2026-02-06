
import React from 'react';
import { IMAGES } from '../constants';

const FeatureItem: React.FC<{ title: string; description: string; icon: string; delayClass?: string }> = ({ title, description, icon, delayClass = "" }) => (
  <div className={`reveal ${delayClass} flex gap-6 mb-10 group`}>
    <div className="flex-shrink-0 w-12 h-12 bg-[#4d4d4d] text-white flex items-center justify-center rounded-sm font-bold shadow-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
      {icon}
    </div>
    <div>
      <h4 className="text-lg font-bold text-[#4d4d4d] uppercase tracking-wider mb-2 group-hover:translate-x-1 transition-transform">{title}</h4>
      <p className="text-gray-600 leading-relaxed font-light">{description}</p>
    </div>
  </div>
);

const RHStandard: React.FC = () => {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        <div className="w-full lg:w-1/2 relative reveal">
          <div className="absolute -top-6 -left-6 w-32 h-32 border-l-4 border-t-4 border-[#4d4d4d] opacity-20" />
          <div className="overflow-hidden shadow-2xl relative z-10 group">
            <img 
              src={IMAGES.rhStandard} 
              alt="The RH Standard" 
              className="w-full h-auto transition-transform duration-[3s] group-hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-4 border-b-4 border-[#4d4d4d] opacity-20" />
        </div>
        
        <div className="w-full lg:w-1/2">
          <div className="reveal">
            <h2 className="text-[#4d4d4d] text-xs font-bold uppercase tracking-[0.4em] mb-4">Quality & Precision</h2>
            <h3 className="text-4xl md:text-5xl font-light text-gray-900 mb-12 italic">Why Choose Richard Hayes?</h3>
          </div>
          
          <div className="space-y-4">
            <FeatureItem 
              icon="99%"
              title="Dustless Sanding"
              delayClass="delay-100"
              description="Using advanced extraction for a 99% dust-free environment, ensuring your home stays clean during renovations."
            />
            <FeatureItem 
              icon="RH"
              title="Friendly & Professional"
              delayClass="delay-200"
              description="A reliable local service you can trust in your home. We treat every property with the utmost respect."
            />
            <FeatureItem 
              icon="★"
              title="Detail Oriented"
              delayClass="delay-300"
              description="Sharp lines, smooth finishes, and spotless clean-ups. Precision is the foundation of our reputation."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default RHStandard;
