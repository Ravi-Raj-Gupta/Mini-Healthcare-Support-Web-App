import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircleHeart, X, Send, Heart, Bot } from 'lucide-react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hey there! I am a simple little helper bot. What can I do for you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), type: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Friendly Mock AI Response Logic
    setTimeout(() => {
      let botResponse = "Oh gosh, I'm just a simple bot and I didn't quite catch that. Want to ask me about 'volunteering', getting 'help', or our 'location'?";
      const lowerInput = userMessage.text.toLowerCase();

      if (lowerInput.includes('volunteer') || lowerInput.includes('join')) {
        botResponse = "We'd love to have you on board! Just head over to our 'Get Involved' page and fill out the quick form. We are always looking for friendly folks to help out.";
      } else if (lowerInput.includes('patient') || lowerInput.includes('help')) {
        botResponse = "If you or someone you know is having a tough time, please drop us a note through our form. Our team tries to prioritize urgent requests right away.";
      } else if (lowerInput.includes('contact') || lowerInput.includes('location')) {
        botResponse = "You can always email us at hello@jaruratcare.org or call +1 (555) 123-4567. We're a community-based group, so we're all over the place!";
      }

      setMessages(prev => [...prev, { id: Date.now(), type: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        className="fixed bottom-6 right-6 w-16 h-16 bg-brand-400 text-stone-900 border-2 border-stone-800 rounded-full shadow-[0_4px_0_rgb(28,25,23)] flex items-center justify-center hover:bg-brand-500 hover:-translate-y-1 transition-all z-50 group"
        whileTap={{ scale: 0.95, translateY: 4, boxShadow: "0 0 0 rgb(28,25,23)" }}
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0 }}
        animate={{ scale: isOpen ? 0 : 1 }}
      >
        <MessageCircleHeart size={32} className="group-hover:animate-bounce" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95, rotate: -2 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 20, scale: 0.95, rotate: 2 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 w-[350px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[calc(100vh-3rem)] bg-[#fffaf0] rounded-3xl border-2 border-stone-800 flex flex-col z-50 overflow-hidden shadow-[0_8px_0_rgb(28,25,23)]"
          >
            {/* Header */}
            <div className="bg-brand-400 border-b-2 border-stone-800 text-stone-900 px-5 py-4 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Bot size={24} />
                <span className="font-handwritten font-bold text-xl mt-1">Little Helper Bot</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-stone-800 hover:text-stone-900 transition-colors bg-white/30 rounded-full p-1 border-2 border-transparent hover:border-stone-800"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] px-4 py-3 text-sm font-medium border-2 border-stone-800 shadow-sm ${
                    msg.type === 'user' 
                      ? 'bg-white text-stone-800 rounded-2xl rounded-br-sm' 
                      : 'bg-brand-100 text-stone-800 rounded-2xl rounded-bl-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-brand-100 border-2 border-stone-800 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm flex space-x-1.5 items-center">
                    <span className="w-2 h-2 bg-stone-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-stone-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-stone-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t-2 border-stone-800">
              <form onSubmit={handleSend} className="flex space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type something nice..."
                  className="flex-grow bg-[#fffaf0] border-2 border-stone-200 rounded-xl px-4 py-2 text-sm font-medium text-stone-800 focus:border-brand-400 focus:ring-0 outline-none transition-colors"
                />
                <button 
                  type="submit"
                  disabled={!input.trim()}
                  className="bg-stone-800 text-white p-2.5 rounded-xl hover:bg-stone-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed border-2 border-stone-800 disabled:border-stone-400"
                >
                  <Send size={20} className="-ml-1 mt-0.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
