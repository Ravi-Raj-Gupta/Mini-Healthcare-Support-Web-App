import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { HeartHandshake } from 'lucide-react';
import LandingPage from './pages/LandingPage';
import VolunteerForm from './pages/VolunteerForm';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans bg-[#fdfbf7] selection:bg-brand-200">
        {/* Navigation */}
        <nav className="bg-[#fdfbf7]/90 backdrop-blur-md border-b-2 border-stone-100 sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-20 items-center">
              <Link to="/" className="flex items-center space-x-3 text-stone-800 hover:text-brand-600 transition-colors">
                <div className="bg-brand-100 p-2 rounded-xl rotate-3">
                  <HeartHandshake size={28} className="text-brand-600" />
                </div>
                <span className="font-handwritten font-bold text-3xl tracking-tight mt-1">Jarurat Care</span>
              </Link>
              <div className="hidden md:flex items-center space-x-6">
                <Link to="/" className="text-stone-600 hover:text-brand-600 font-medium transition-colors underline-offset-4 hover:underline">Home</Link>
                <Link to="/volunteer" className="text-stone-600 hover:text-brand-600 font-medium transition-colors underline-offset-4 hover:underline">Get Involved</Link>
                <Link to="/volunteer" className="hand-drawn-border bg-brand-400 hover:bg-brand-500 text-stone-900 px-6 py-2.5 font-bold transition-all hover:-translate-y-0.5 shadow-sm">
                  Join Us
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/volunteer" element={<VolunteerForm />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-stone-900 text-stone-300 py-16 border-t-[8px] border-brand-500">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <div className="flex items-center space-x-2 text-white mb-6">
                  <HeartHandshake size={28} className="text-brand-400" />
                  <span className="font-handwritten font-bold text-3xl mt-1 text-white">Jarurat Care</span>
                </div>
                <p className="text-stone-400 max-w-sm text-lg leading-relaxed mb-6 font-handwritten">
                  Just a group of people who believe that a little bit of help goes a very long way. Let's look out for each other.
                </p>
                <div className="text-sm text-stone-500">
                  Built with ❤️ for our community.
                </div>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Links</h3>
                  <ul className="space-y-3">
                    <li><Link to="/" className="hover:text-brand-400 transition-colors">Home base</Link></li>
                    <li><Link to="/volunteer" className="hover:text-brand-400 transition-colors">Volunteer with us</Link></li>
                    <li><Link to="/volunteer" className="hover:text-brand-400 transition-colors">Request help</Link></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Say Hello</h3>
                  <ul className="space-y-3 text-stone-400">
                    <li className="hover:text-white transition-colors cursor-pointer">hello@jaruratcare.org</li>
                    <li>+1 (555) 123-4567</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </footer>

        {/* Floating AI Chatbot - but made to look friendly! */}
        <Chatbot />
      </div>
    </Router>
  );
}

export default App;
