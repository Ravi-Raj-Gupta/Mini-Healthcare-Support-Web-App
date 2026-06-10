import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Check, User, Mail, Phone, Heart } from 'lucide-react';

const VolunteerForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'volunteer',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [aiSummary, setAiSummary] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call and simple AI Sorting
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Fun/Approachable mock AI Logic
      let priority = 'Normal';
      let tags = ['General Chat'];
      
      const text = formData.message.toLowerCase();
      
      if (formData.role === 'patient') {
        priority = text.includes('urgent') || text.includes('emergency') || text.includes('help me now') ? 'High Priority' : 'Needs Follow-up';
        tags = ['Patient Care', 'Needs checking in'];
      } else {
        tags = ['Awesome Volunteer', 'Ready to help'];
      }

      setAiSummary({
        priority,
        tags,
        summaryText: formData.role === 'volunteer' 
          ? `Yay! A new volunteer, ${formData.name}, wants to join the team. They wrote a nice note. Let's get them onboarded ASAP!` 
          : `Hey team, ${formData.name} reached out for support. Based on their note, it looks like this is ${priority}. Let's make sure someone connects with them soon.`
      });
      
    }, 1800);
  };

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-handwritten text-5xl font-bold text-stone-800 mb-4">Let's do this!</h1>
          <p className="text-xl text-stone-600 font-medium">
            Whether you're looking to help out or you need a little help yourself, just drop your details below. We've got a clever little system that sorts everything so we can respond super fast.
          </p>
        </div>

        <div className="bg-white hand-drawn-border p-2">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: 20 }}
                className="p-6 sm:p-10 border-2 border-dashed border-stone-200 rounded-3xl"
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-bold text-stone-700 mb-2">What should we call you?</label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        className="block w-full rounded-xl border-2 border-stone-200 bg-[#fdfbf7] focus:border-brand-500 focus:ring-0 py-3 px-4 transition-colors font-medium text-stone-800"
                        placeholder="e.g. Jane Doe"
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-bold text-stone-700 mb-2">Your email address</label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        className="block w-full rounded-xl border-2 border-stone-200 bg-[#fdfbf7] focus:border-brand-500 focus:ring-0 py-3 px-4 transition-colors font-medium text-stone-800"
                        placeholder="jane@example.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-bold text-stone-700 mb-2">Phone number (optional)</label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        className="block w-full rounded-xl border-2 border-stone-200 bg-[#fdfbf7] focus:border-brand-500 focus:ring-0 py-3 px-4 transition-colors font-medium text-stone-800"
                        placeholder="555-123-4567"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div>
                      <label htmlFor="role" className="block text-sm font-bold text-stone-700 mb-2">I am here to...</label>
                      <select
                        name="role"
                        id="role"
                        className="block w-full rounded-xl border-2 border-stone-200 bg-[#fdfbf7] focus:border-brand-500 focus:ring-0 py-3 px-4 transition-colors font-medium text-stone-800"
                        value={formData.role}
                        onChange={handleChange}
                      >
                        <option value="volunteer">Lend a hand (Volunteer)</option>
                        <option value="patient">Get some help (Patient/Support)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-stone-700 mb-2">Anything else we should know?</label>
                    <textarea
                      name="message"
                      id="message"
                      rows="4"
                      className="block w-full rounded-xl border-2 border-stone-200 bg-[#fdfbf7] focus:border-brand-500 focus:ring-0 py-3 px-4 transition-colors font-medium text-stone-800 resize-none"
                      placeholder="Tell us what's on your mind..."
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex justify-center items-center py-4 px-4 border-2 border-stone-800 rounded-xl font-bold text-stone-900 bg-brand-400 hover:bg-brand-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-1 shadow-[0_4px_0_rgb(28,25,23)] hover:shadow-[0_2px_0_rgb(28,25,23)] active:-translate-y-0 active:shadow-none"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center space-x-2">
                        <Sparkles size={20} className="animate-pulse" />
                        <span>Our little bot is sorting this out...</span>
                      </span>
                    ) : 'Send it our way!'}
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 sm:p-12 text-center"
              >
                <div className="w-24 h-24 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-stone-800 rotate-3">
                  <Check size={48} strokeWidth={3} />
                </div>
                <h2 className="font-handwritten text-4xl font-bold text-stone-900 mb-4">High five! Got it.</h2>
                <p className="text-stone-600 mb-10 text-lg">Thanks so much, {formData.name}. We've received your note and someone will be in touch shortly.</p>
                
                {/* Friendly AI Summary Block */}
                {aiSummary && (
                  <div className="bg-[#fffaf0] rounded-2xl p-6 border-2 border-dashed border-stone-300 text-left relative transform -rotate-1">
                    <div className="flex items-center space-x-2 text-stone-500 font-bold mb-3 uppercase tracking-wider text-xs">
                      <Sparkles size={16} />
                      <span>Behind the scenes peek:</span>
                    </div>
                    <p className="font-handwritten text-2xl text-stone-800 mb-5 leading-tight">
                      "{aiSummary.summaryText}"
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      <span className="text-sm bg-white border-2 border-stone-200 text-stone-600 px-3 py-1 rounded-full font-bold">
                        Priority: <span className={aiSummary.priority === 'High Priority' ? 'text-red-500' : 'text-brand-600'}>{aiSummary.priority}</span>
                      </span>
                      {aiSummary.tags.map((tag, i) => (
                        <span key={i} className="text-sm bg-white border-2 border-stone-200 text-stone-600 px-3 py-1 rounded-full font-bold">
                          🏷️ {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                <button 
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({name: '', email: '', phone: '', role: 'volunteer', message: ''});
                  }}
                  className="mt-10 font-bold text-stone-500 hover:text-stone-800 underline underline-offset-4 transition-colors"
                >
                  Need to send another one?
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default VolunteerForm;
