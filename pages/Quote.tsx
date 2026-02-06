
import React, { useState, useEffect } from 'react';
import { getDecoratingAdvice } from '../services/geminiService';

const Quote: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    postcode: '',
    serviceType: 'Interior Painting',
    details: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Get Gemini advice while "sending" the form
    const advice = await getDecoratingAdvice(formData.serviceType, formData.details);
    setAiAdvice(advice || null);
    
    // Simulate API delay
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-6 animate-in fade-in zoom-in duration-500">
        <div className="max-w-xl w-full text-center py-20 bg-gray-50 p-12 shadow-sm reveal active">
          <div className="w-16 h-16 bg-green-100 text-green-600 flex items-center justify-center rounded-full mx-auto mb-6 text-3xl animate-bounce">✓</div>
          <h2 className="text-3xl font-light text-[#4d4d4d] mb-4">Request Received</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Thank you, {formData.name}. We'll review your details for the project in {formData.postcode} and get back to you shortly.
          </p>
          
          {aiAdvice && (
            <div className="bg-white p-6 border-l-4 border-[#4d4d4d] text-left mb-8 shadow-sm animate-in slide-in-from-left duration-700 delay-300">
              <p className="text-xs uppercase font-bold tracking-widest text-[#4d4d4d] mb-2">RH Instant Expert Tip:</p>
              <p className="text-gray-600 italic font-light leading-relaxed">"{aiAdvice}"</p>
            </div>
          )}
          
          <button 
            onClick={() => window.location.href = '#/'}
            className="text-xs font-bold uppercase tracking-widest text-[#4d4d4d] border-b-2 border-[#4d4d4d] pb-1 hover:opacity-70 transition-all active:scale-95"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="py-20 px-6 animate-in fade-in slide-in-from-bottom-10 duration-1000">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-light text-[#4d4d4d] mb-6 tracking-tight">Request a Free Estimate</h1>
          <p className="text-gray-500 max-w-lg mx-auto leading-relaxed">
            Please fill in the details below. For the most accurate quote, let us know if you require specific services like spraying or wallpaper hanging.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2 group">
              <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-gray-400 group-focus-within:text-[#4d4d4d] transition-colors">Your Full Name</label>
              <input
                required
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Smith"
                className="w-full bg-gray-50 border-b border-gray-200 py-4 px-2 outline-none focus:border-[#4d4d4d] focus:bg-white transition-all duration-300"
              />
            </div>
            <div className="space-y-2 group">
              <label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest text-gray-400 group-focus-within:text-[#4d4d4d] transition-colors">Phone Number</label>
              <input
                required
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="07xxx xxx xxx"
                className="w-full bg-gray-50 border-b border-gray-200 py-4 px-2 outline-none focus:border-[#4d4d4d] focus:bg-white transition-all duration-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2 group">
              <label htmlFor="postcode" className="text-xs font-bold uppercase tracking-widest text-gray-400 group-focus-within:text-[#4d4d4d] transition-colors">Postcode</label>
              <input
                required
                type="text"
                id="postcode"
                name="postcode"
                value={formData.postcode}
                onChange={handleChange}
                placeholder="LE12 3AB"
                className="w-full bg-gray-50 border-b border-gray-200 py-4 px-2 outline-none focus:border-[#4d4d4d] focus:bg-white transition-all duration-300"
              />
            </div>
            <div className="space-y-2 group">
              <label htmlFor="serviceType" className="text-xs font-bold uppercase tracking-widest text-gray-400 group-focus-within:text-[#4d4d4d] transition-colors">Service Required</label>
              <select
                id="serviceType"
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                className="w-full bg-gray-50 border-b border-gray-200 py-4 px-2 outline-none focus:border-[#4d4d4d] focus:bg-white transition-all duration-300 appearance-none cursor-pointer"
              >
                <option>Interior Painting</option>
                <option>Exterior Painting</option>
                <option>Wallpapering</option>
                <option>Furniture Spraying</option>
                <option>Dustless Sanding</option>
              </select>
            </div>
          </div>

          <div className="space-y-2 group">
            <label htmlFor="details" className="text-xs font-bold uppercase tracking-widest text-gray-400 group-focus-within:text-[#4d4d4d] transition-colors">Project Details</label>
            <textarea
              id="details"
              name="details"
              rows={5}
              value={formData.details}
              onChange={handleChange}
              placeholder="Tell us about the room size, condition of walls, or any specific finish requirements..."
              className="w-full bg-gray-50 border-b border-gray-200 py-4 px-2 outline-none focus:border-[#4d4d4d] focus:bg-white transition-all duration-300 resize-none"
            />
          </div>

          <div className="pt-6">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#4d4d4d] text-white py-5 text-sm font-bold uppercase tracking-[0.3em] hover:bg-black transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl active:scale-[0.98]"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : 'Send Request'}
            </button>
            <p className="text-center text-[10px] text-gray-400 mt-4 uppercase tracking-widest font-medium">
              We typically respond within 24 hours
            </p>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Quote;
