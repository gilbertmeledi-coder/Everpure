/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Droplets, 
  Menu, 
  X, 
  ChevronDown, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Award, 
  Search,
  Coffee,
  Home,
  Factory,
  CheckCircle2,
  Calculator,
  Download,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Page, Product } from './types';
import { PRODUCTS, INDUSTRIES, TRUST_PARTNERS } from './constants';

// --- Components ---

const Navbar = ({ activePage, setActivePage }: { activePage: Page, setActivePage: (p: Page) => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState<string | null>(null);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => setActivePage('home')}
          >
            <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center mr-3 group-hover:bg-brand-accent transition-colors">
              <Droplets className="text-white w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-display font-bold text-brand-blue tracking-tighter">EVERPURE</span>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold -mt-1">Est. 1933</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <div 
              className="relative group"
              onMouseEnter={() => setIsMegaMenuOpen('products')}
              onMouseLeave={() => setIsMegaMenuOpen(null)}
            >
              <button className="flex items-center text-sm font-semibold text-slate-600 hover:text-brand-blue transition-colors">
                Solutions <ChevronDown className="ml-1 w-4 h-4" />
              </button>
              
              <AnimatePresence>
                {isMegaMenuOpen === 'products' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full -left-20 w-[600px] mt-2 p-6 bg-white rounded-2xl shadow-2xl border border-slate-100 grid grid-cols-2 gap-8"
                  >
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">By Industry</h4>
                      <div className="space-y-4">
                        {INDUSTRIES.map(ind => (
                          <div key={ind.id} className="flex items-start group/item cursor-pointer">
                            <div className="p-2 bg-slate-50 rounded-lg group-hover/item:bg-brand-blue/10 transition-colors">
                              {ind.icon === 'Coffee' && <Coffee className="w-5 h-5 text-brand-blue" />}
                              {ind.icon === 'Home' && <Home className="w-5 h-5 text-brand-blue" />}
                              {ind.icon === 'Factory' && <Factory className="w-5 h-5 text-brand-blue" />}
                            </div>
                            <div className="ml-3">
                              <p className="text-sm font-bold text-slate-900 group-hover/item:text-brand-blue">{ind.name}</p>
                              <p className="text-xs text-slate-500">{ind.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-4">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Featured Tech</h4>
                      <div className="aspect-video bg-brand-blue rounded-lg mb-3 overflow-hidden relative">
                        <img src="https://picsum.photos/seed/tech/400/225" alt="Technology" className="object-cover w-full h-full opacity-60" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Zap className="text-white w-8 h-8" />
                        </div>
                      </div>
                      <p className="text-sm font-bold text-slate-900">Fibredyne™ II Technology</p>
                      <p className="text-xs text-slate-500 mb-3">Superior sediment reduction and chlorine taste & odor removal.</p>
                      <button className="text-xs font-bold text-brand-blue flex items-center">
                        Learn more <ArrowRight className="ml-1 w-3 h-3" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button 
              onClick={() => setActivePage('technology')}
              className={`text-sm font-semibold transition-colors ${activePage === 'technology' ? 'text-brand-blue' : 'text-slate-600 hover:text-brand-blue'}`}
            >
              Innovation
            </button>
            <button 
              onClick={() => setActivePage('trust-center')}
              className={`text-sm font-semibold transition-colors ${activePage === 'trust-center' ? 'text-brand-blue' : 'text-slate-600 hover:text-brand-blue'}`}
            >
              Trust Center
            </button>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={() => setActivePage('find-filter')}
              className="flex items-center px-5 py-2.5 bg-brand-blue text-white text-sm font-bold rounded-full hover:bg-brand-accent transition-all shadow-lg shadow-brand-blue/20"
            >
              Find Your Filter <Search className="ml-2 w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <button className="block w-full text-left text-lg font-bold text-slate-900">Solutions</button>
              <button className="block w-full text-left text-lg font-bold text-slate-900">Innovation</button>
              <button className="block w-full text-left text-lg font-bold text-slate-900">Trust Center</button>
              <button className="w-full py-4 bg-brand-blue text-white font-bold rounded-xl">Find Your Filter</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onCtaClick }: { onCtaClick: () => void }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
        <img 
          src="https://picsum.photos/seed/water-pure/1920/1080" 
          alt="Pure Water" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase tracking-widest rounded-full mb-6">
              90 Years of Purity
            </span>
            <h1 className="text-5xl lg:text-7xl font-display font-bold text-brand-blue leading-[1.1] mb-8">
              Water You Can <span className="text-brand-accent italic">Trust.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              From the world's busiest coffee shops to your kitchen sink, Everpure provides clinical-grade filtration that protects your equipment and your health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onCtaClick}
                className="px-8 py-4 bg-brand-blue text-white font-bold rounded-full hover:bg-brand-accent transition-all shadow-xl shadow-brand-blue/20 flex items-center justify-center"
              >
                Explore Solutions <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-white text-brand-blue font-bold rounded-full border border-slate-200 hover:border-brand-blue transition-all flex items-center justify-center">
                Watch Heritage Story
              </button>
            </div>
          </motion.div>

          <div className="mt-16 flex items-center space-x-8 opacity-50 grayscale">
            <ShieldCheck className="w-12 h-12" />
            <Award className="w-12 h-12" />
            <div className="h-8 w-px bg-slate-300" />
            <span className="text-xs font-bold uppercase tracking-widest">NSF Certified</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const AudienceSplitter = () => {
  const audiences = [
    {
      title: 'Residential',
      desc: 'Premium filtration for your home and family.',
      icon: <Home className="w-8 h-8" />,
      image: 'https://picsum.photos/seed/home-filter/600/400',
      cta: 'Shop Home Systems'
    },
    {
      title: 'Foodservice',
      desc: 'The gold standard for coffee and beverage quality.',
      icon: <Coffee className="w-8 h-8" />,
      image: 'https://picsum.photos/seed/cafe/600/400',
      cta: 'Commercial Solutions'
    },
    {
      title: 'Industrial',
      desc: 'High-capacity systems for mission-critical facilities.',
      icon: <Factory className="w-8 h-8" />,
      image: 'https://picsum.photos/seed/factory/600/400',
      cta: 'Industrial Specs'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-display font-bold text-brand-blue mb-4">Engineered for Every Need</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Select your application to find the perfect filtration system for your specific water challenges.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {audiences.map((aud, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-3xl bg-slate-50 border border-slate-100 p-8 cursor-pointer"
            >
              <div className="mb-6 p-4 bg-white rounded-2xl w-fit shadow-sm group-hover:bg-brand-blue group-hover:text-white transition-colors">
                {aud.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{aud.title}</h3>
              <p className="text-slate-500 mb-8">{aud.desc}</p>
              <button className="flex items-center text-brand-blue font-bold group-hover:text-brand-accent transition-colors">
                {aud.cta} <ArrowRight className="ml-2 w-4 h-4" />
              </button>
              <div className="mt-8 rounded-2xl overflow-hidden aspect-video">
                <img src={aud.image} alt={aud.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PureDifference = () => {
  const features = [
    { title: 'Sub-Micron Filtration', desc: 'Reduces particles as small as 0.5 microns in size by mechanical means.', icon: <ShieldCheck /> },
    { title: 'Scale Inhibition', desc: 'Protects expensive equipment from limescale buildup and corrosion.', icon: <Zap /> },
    { title: 'Bacteriostatic Control', desc: 'Prevents the growth of bacteria within the filter media.', icon: <Award /> },
    { title: 'Taste & Odor Removal', desc: 'Eliminates chlorine and off-tastes for consistent beverage quality.', icon: <Droplets /> }
  ];

  return (
    <section className="py-24 bg-brand-blue text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="100" cy="50" r="40" fill="none" stroke="white" strokeWidth="0.5" />
          <circle cx="100" cy="50" r="30" fill="none" stroke="white" strokeWidth="0.5" />
          <circle cx="100" cy="50" r="20" fill="none" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-4 block">The Science of Pure</span>
            <h2 className="text-4xl lg:text-6xl font-display font-bold mb-8 leading-tight">Why the World's Best Brands Choose Everpure</h2>
            <p className="text-blue-100 text-lg mb-12 leading-relaxed">
              Our proprietary filtration technologies don't just clean water—they engineer it. We provide the precise chemistry required for perfect extraction and equipment longevity.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((f, i) => (
                <div key={i} className="flex items-start">
                  <div className="mr-4 text-brand-accent">
                    {React.cloneElement(f.icon as React.ReactElement, { className: 'w-6 h-6' })}
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{f.title}</h4>
                    <p className="text-sm text-blue-200">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-white/5 rounded-full p-12 backdrop-blur-3xl border border-white/10">
              <img 
                src="https://picsum.photos/seed/filter-tech/800/800" 
                alt="Filter Tech" 
                className="w-full h-full object-contain rounded-full shadow-2xl"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-2xl text-slate-900 max-w-[240px]">
              <div className="flex items-center mb-2">
                <CheckCircle2 className="text-green-500 mr-2 w-5 h-5" />
                <span className="font-bold text-sm">NSF Standard 42 & 53</span>
              </div>
              <p className="text-xs text-slate-500">Certified for the reduction of aesthetic and health-related contaminants.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-slate-400 mb-12">Trusted by Global Leaders</p>
        <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-40 grayscale">
          {TRUST_PARTNERS.map(p => (
            <span key={p} className="text-2xl font-display font-black tracking-tighter text-slate-900">{p}</span>
          ))}
        </div>
        
        <div className="mt-20 max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-xl border border-slate-100 relative">
          <div className="absolute -top-6 left-10 w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center text-white text-3xl font-serif">“</div>
          <p className="text-xl italic text-slate-700 mb-6 leading-relaxed">
            "Everpure has been our exclusive water filtration partner for over 15 years. Their consistency across 2,000+ locations ensures that our signature coffee tastes exactly the same in London as it does in New York."
          </p>
          <div className="flex items-center">
            <div className="w-12 h-12 bg-slate-200 rounded-full mr-4" />
            <div>
              <p className="font-bold text-slate-900">Director of Operations</p>
              <p className="text-sm text-slate-500">Global Coffee Chain</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const LeadMagnet = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-light rounded-[3rem] p-8 lg:p-20 flex flex-col lg:flex-row items-center gap-16 border border-slate-200">
          <div className="lg:w-1/2">
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-brand-blue mb-6">Know Your Water. Protect Your Business.</h2>
            <p className="text-slate-600 text-lg mb-8">
              Download the 2026 Global Water Quality Report. Our experts analyze emerging contaminants and their impact on foodservice equipment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your work email" 
                className="flex-1 px-6 py-4 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
              <button className="px-8 py-4 bg-brand-blue text-white font-bold rounded-full hover:bg-brand-accent transition-all flex items-center justify-center">
                Get the Report <Download className="ml-2 w-5 h-5" />
              </button>
            </div>
            <p className="mt-4 text-xs text-slate-400">Join 15,000+ facility managers receiving our monthly water insights.</p>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="bg-white p-8 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 border border-slate-100">
              <div className="flex justify-between items-start mb-8">
                <Droplets className="text-brand-blue w-10 h-10" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Whitepaper 2026</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">The Impact of Water Hardness on Espresso Extraction</h3>
              <div className="space-y-3 mb-8">
                <div className="h-2 bg-slate-100 rounded-full w-full" />
                <div className="h-2 bg-slate-100 rounded-full w-5/6" />
                <div className="h-2 bg-slate-100 rounded-full w-4/6" />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />)}
                </div>
                <span className="text-xs font-bold text-slate-400">+1.2k downloads</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <div className="flex items-center mb-6">
              <Droplets className="text-brand-accent w-8 h-8 mr-2" />
              <span className="text-2xl font-display font-bold tracking-tighter">EVERPURE</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Providing precision-engineered water filtration solutions since 1933. Part of the Pentair family of brands.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-brand-accent transition-colors cursor-pointer">
                <ExternalLink className="w-5 h-5" />
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Solutions</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="hover:text-white cursor-pointer transition-colors">Coffee & Espresso</li>
              <li className="hover:text-white cursor-pointer transition-colors">Ice Machines</li>
              <li className="hover:text-white cursor-pointer transition-colors">Steam & Combi Ovens</li>
              <li className="hover:text-white cursor-pointer transition-colors">Residential Drinking Water</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="hover:text-white cursor-pointer transition-colors">Find a Distributor</li>
              <li className="hover:text-white cursor-pointer transition-colors">Installation Guides</li>
              <li className="hover:text-white cursor-pointer transition-colors">Warranty Registration</li>
              <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Certifications</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                <span className="text-[10px] font-bold">NSF/ANSI</span>
              </div>
              <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                <span className="text-[10px] font-bold">WQA GOLD</span>
              </div>
              <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                <span className="text-[10px] font-bold">ISO 9001</span>
              </div>
              <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                <span className="text-[10px] font-bold">IAPMO</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-500">© 2026 Everpure. All rights reserved. Pentair is an equal opportunity employer.</p>
          <div className="flex space-x-6 text-xs text-slate-500">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-white cursor-pointer">Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FindYourFilter = () => {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState<any>({});

  const nextStep = (key: string, val: string) => {
    setSelections({ ...selections, [key]: val });
    setStep(step + 1);
  };

  return (
    <section className="pt-32 pb-24 bg-brand-light min-h-screen">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-[2rem] p-8 lg:p-16 shadow-2xl border border-slate-100">
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">Step {step} of 3</span>
              <div className="flex space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className={`h-1.5 w-8 rounded-full transition-colors ${i <= step ? 'bg-brand-blue' : 'bg-slate-100'}`} />
                ))}
              </div>
            </div>
            <h2 className="text-3xl font-display font-bold text-slate-900">Find Your Perfect Filter</h2>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <p className="text-lg text-slate-600 mb-8">Where will this filter be used?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Home / Residential', 'Restaurant / Cafe', 'Office / Workplace', 'Industrial Facility'].map(opt => (
                    <button 
                      key={opt}
                      onClick={() => nextStep('environment', opt)}
                      className="p-6 text-left border-2 border-slate-100 rounded-2xl hover:border-brand-blue hover:bg-brand-blue/5 transition-all group"
                    >
                      <span className="font-bold text-slate-900 group-hover:text-brand-blue">{opt}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <p className="text-lg text-slate-600 mb-8">What is your primary concern?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Scale Buildup', 'Chlorine Taste & Odor', 'Lead & Heavy Metals', 'Bacteria / Viruses'].map(opt => (
                    <button 
                      key={opt}
                      onClick={() => nextStep('concern', opt)}
                      className="p-6 text-left border-2 border-slate-100 rounded-2xl hover:border-brand-blue hover:bg-brand-blue/5 transition-all group"
                    >
                      <span className="font-bold text-slate-900 group-hover:text-brand-blue">{opt}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="text-green-600 w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">We've Found Your Match</h3>
                  <p className="text-slate-500 mb-10">Based on your needs for {selections.environment} to address {selections.concern}.</p>
                  
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex items-center text-left mb-10">
                    <div className="w-24 h-24 bg-white rounded-xl mr-6 flex items-center justify-center overflow-hidden">
                      <img src={PRODUCTS[0].image} alt="Product" className="object-cover w-full h-full" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-blue text-xl">{PRODUCTS[0].name}</h4>
                      <p className="text-sm text-slate-500 mb-2">Commercial Grade Filtration</p>
                      <button className="text-xs font-bold text-brand-accent flex items-center">
                        View Product Details <ArrowRight className="ml-1 w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="flex-1 py-4 bg-brand-blue text-white font-bold rounded-full">Request a Quote</button>
                    <button className="flex-1 py-4 bg-white text-brand-blue border border-slate-200 font-bold rounded-full">Find Installer</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const ProductDetail = () => {
  const [savings, setSavings] = useState(0);
  const [machines, setMachines] = useState(1);

  useEffect(() => {
    // Simple logic: Each machine saves $450/year in maintenance with Everpure
    setSavings(machines * 450);
  }, [machines]);

  return (
    <section className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div className="space-y-8">
            <div className="aspect-[4/5] bg-slate-50 rounded-[2rem] overflow-hidden border border-slate-100">
              <img src={PRODUCTS[0].image} alt={PRODUCTS[0].name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="aspect-square bg-slate-50 rounded-xl border border-slate-100 overflow-hidden opacity-50 hover:opacity-100 cursor-pointer transition-opacity">
                  <img src={`https://picsum.photos/seed/thumb${i}/200/200`} alt="Thumb" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-4 block">Commercial Filtration</span>
            <h1 className="text-4xl lg:text-5xl font-display font-bold text-brand-blue mb-6">{PRODUCTS[0].name}</h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              Scale is the enemy of your coffee machine. The Claris Ultra solves this by combining mineral reduction and corrosion protection in a single cartridge.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-12">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Capacity</p>
                <p className="font-bold text-slate-900">{PRODUCTS[0].specs.capacity}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Flow Rate</p>
                <p className="font-bold text-slate-900">{PRODUCTS[0].specs.flowRate}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Micron</p>
                <p className="font-bold text-slate-900">{PRODUCTS[0].specs.micronRating}</p>
              </div>
            </div>

            <div className="space-y-6 mb-12">
              <div className="flex items-center p-6 bg-brand-blue/5 rounded-2xl border border-brand-blue/10">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4 shadow-sm">
                  <Calculator className="text-brand-blue w-6 h-6" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-900">Maintenance Savings Calculator</p>
                  <div className="flex items-center mt-2">
                    <input 
                      type="range" 
                      min="1" 
                      max="20" 
                      value={machines} 
                      onChange={(e) => setMachines(parseInt(e.target.value))}
                      className="flex-1 mr-4 accent-brand-blue"
                    />
                    <span className="font-bold text-brand-blue">{machines} Machines</span>
                  </div>
                </div>
                <div className="text-right ml-6">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Est. Annual Savings</p>
                  <p className="text-2xl font-display font-bold text-brand-blue">${savings}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 py-5 bg-brand-blue text-white font-bold rounded-full shadow-xl shadow-brand-blue/20">Get Wholesale Pricing</button>
              <button className="flex-1 py-5 bg-white text-brand-blue border border-slate-200 font-bold rounded-full">Find Local Installer</button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-24">
          <h2 className="text-3xl font-display font-bold text-brand-blue mb-12">Technical Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-6">
            {[
              ['Pressure Requirements', '10 - 125 psi (0.7 – 8.6 bar)'],
              ['Temperature', '35 - 100°F (2 - 38°C)'],
              ['Overall Dimensions', '18.5" H x 3.74" D'],
              ['Electrical Connection', 'None required'],
              ['Shipping Weight', '4 lbs'],
              ['Certification', 'NSF/ANSI Standard 42']
            ].map(([label, val]) => (
              <div key={label} className="flex justify-between py-4 border-b border-slate-50">
                <span className="text-slate-500">{label}</span>
                <span className="font-bold text-slate-900">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      
      <main className="flex-grow">
        {activePage === 'home' && (
          <>
            <Hero onCtaClick={() => setActivePage('find-filter')} />
            <AudienceSplitter />
            <PureDifference />
            <SocialProof />
            <LeadMagnet />
          </>
        )}

        {activePage === 'find-filter' && <FindYourFilter />}
        
        {activePage === 'technology' && <PureDifference />}

        {activePage === 'trust-center' && <SocialProof />}

        {/* For demo purposes, clicking "Solutions" or products leads to PDP */}
        {(activePage === 'commercial' || activePage === 'residential' || activePage === 'product-detail') && (
          <ProductDetail />
        )}
      </main>

      <Footer />

      {/* SEO Schema Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Everpure",
          "image": "https://ais-dev-smvsacxjynpkbfxiwpxeba-487055017954.europe-west2.run.app/logo.png",
          "description": "Premium water filtration solutions for residential, commercial, and industrial use.",
          "url": "https://ais-dev-smvsacxjynpkbfxiwpxeba-487055017954.europe-west2.run.app",
          "telephone": "+1-800-EVERPURE",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "1040 Muirfield Drive",
            "addressLocality": "Hanover Park",
            "addressRegion": "IL",
            "postalCode": "60133",
            "addressCountry": "US"
          }
        })}
      </script>
    </div>
  );
}
