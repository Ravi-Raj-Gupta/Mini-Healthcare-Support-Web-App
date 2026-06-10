import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Coffee, Smile, Star } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, delay, rotation }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className={`bg-white p-8 hand-drawn-border shadow-sm hover:shadow-md transition-all hover:-translate-y-1 ${rotation}`}
  >
    <div className="w-14 h-14 bg-brand-100 text-brand-700 rounded-full flex items-center justify-center mb-6 border-2 border-stone-800 -ml-2 -mt-2">
      <Icon size={28} strokeWidth={2.5} />
    </div>
    <h3 className="font-handwritten text-2xl font-bold mb-3 text-stone-800">{title}</h3>
    <p className="text-stone-600 leading-relaxed font-medium">{description}</p>
  </motion.div>
);

const LandingPage = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-28 lg:pb-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="z-10 relative"
            >
              <div className="inline-flex items-center space-x-2 bg-yellow-100 border-2 border-stone-800 text-stone-800 px-4 py-1.5 rounded-full text-sm font-bold mb-8 transform -rotate-2">
                <Star size={16} className="text-brand-500 fill-brand-500" />
                <span>Community First</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-extrabold text-stone-900 leading-[1.1] mb-6 tracking-tight">
                Help someone <br/>
                <span className="font-handwritten text-brand-600 relative inline-block">
                  feel better today.
                  <svg className="absolute w-full h-4 -bottom-1 left-0 text-brand-300 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="transparent" />
                  </svg>
                </span>
              </h1>
              
              <p className="text-xl text-stone-600 mb-10 leading-relaxed font-medium max-w-md">
                We believe nobody should navigate their health journey alone. 
                Whether you need a hand, or want to lend one—you've come to the right place.
              </p>
              
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <Link to="/volunteer" className="hand-drawn-border bg-brand-400 hover:bg-brand-500 text-stone-900 px-8 py-4 font-bold text-lg transition-all text-center flex items-center justify-center space-x-2 hover:-translate-y-1 shadow-sm">
                  <span>Get involved</span>
                  <Heart size={20} className="fill-stone-800" />
                </Link>
                <Link to="/volunteer" className="hand-drawn-border bg-white hover:bg-stone-50 text-stone-800 px-8 py-4 font-bold text-lg transition-all text-center hover:-translate-y-1 shadow-sm">
                  I need help
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative md:pl-10"
            >
              {/* Playful Hero Illustration / Card */}
              <div className="relative w-full aspect-square max-w-sm mx-auto">
                <div className="absolute inset-0 bg-brand-200 hand-drawn-border transform rotate-6 scale-105" />
                <div className="absolute inset-0 bg-stone-800 hand-drawn-border transform -rotate-3 scale-105" />
                <div className="absolute inset-0 bg-white hand-drawn-border p-8 flex flex-col justify-center text-center items-center">
                  <div className="relative mb-6">
                    <img 
                      src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=fcd34d" 
                      alt="Happy volunteer" 
                      className="w-32 h-32 rounded-full border-4 border-stone-800 bg-brand-100"
                    />
                    <div className="absolute -bottom-2 -right-4 bg-white border-2 border-stone-800 text-xs font-bold px-3 py-1 rounded-full transform rotate-12">
                      Meet Alex!
                    </div>
                  </div>
                  <h3 className="font-handwritten text-3xl font-bold text-stone-800 mb-2">We're here for you.</h3>
                  <p className="text-stone-500 font-medium leading-relaxed px-4">
                    Got a quick question? Try tapping the friendly little icon in the corner. Our simple bot can help!
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Value Props Section */}
      <section className="py-24 bg-[#fffaf0] border-y-2 border-stone-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 relative">
            <h2 className="font-handwritten text-4xl md:text-5xl font-bold text-stone-800 mb-6">Why we do what we do</h2>
            <p className="text-stone-600 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
              We just want to make it ridiculously easy for good people to help others who are going through a tough time. It's that simple.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10">
            <FeatureCard 
              icon={Smile} 
              title="Real Human Empathy" 
              description="Technology is cool, but a real person smiling and helping you out? That's magic. We connect you with verified, caring folks."
              delay={0.1}
              rotation="-rotate-1"
            />
            <FeatureCard 
              icon={Coffee} 
              title="Always Approachable" 
              description="No confusing corporate jargon or endless waiting lines. Just simple forms, a helpful little bot, and people ready to chat."
              delay={0.2}
              rotation="rotate-2 mt-4 md:mt-8"
            />
            <FeatureCard 
              icon={Heart} 
              title="Safe & Private" 
              description="Your privacy means everything to us. We only share what's absolutely necessary to get you the support you need."
              delay={0.3}
              rotation="-rotate-2"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
