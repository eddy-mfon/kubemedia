import React, { useState } from 'react';
import { ArrowUpRight, Instagram, Youtube, ArrowRight, Check } from 'lucide-react';

// Custom TikTok Icon component
const TikTokIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const Contact: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Email is required');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    
    setError('');
    setIsSubmitted(true);
    
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitted(false);
      setEmail('');
    }, 3000);
  };

  return (
    <section id="contact" className="min-h-screen flex flex-col justify-between pt-32 pb-12 bg-white text-black px-6">
      <div className="container mx-auto h-full flex flex-col flex-grow justify-center">
        <div className="mb-12">
          <span className="font-mono text-sm tracking-widest uppercase mb-4 block text-neutral-500">
            Got a project in mind?
          </span>
          <h2 className="text-[12vw] leading-[0.8] font-display font-bold tracking-tighter hover:text-brand-beige transition-colors duration-500 cursor-pointer group flex items-end">
            LET'S TALK
            <ArrowUpRight className="w-[10vw] h-[10vw] ml-4 text-black group-hover:rotate-45 transition-transform duration-500" />
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 border-t border-black/10 pt-12">
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="font-display font-bold text-xl mb-6">Contact</h3>
              <a href="mailto:kubemedia00@gmail.com" className="block text-xl md:text-2xl hover:text-brand-beige transition-colors mb-2 break-all">
                kubemedia00@gmail.com
              </a>
              <p className="text-neutral-500 mb-8">+234 909 604 9349</p>
            </div>

            <form onSubmit={handleSubmit} className="w-full max-w-sm">
              <label htmlFor="email" className="block font-mono text-xs uppercase tracking-widest text-neutral-400 mb-2">
                Stay in the loop
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="text"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  className={`w-full bg-neutral-100 border-b-2 px-4 py-3 outline-none focus:bg-white transition-all ${
                    error ? 'border-red-500' : 'border-neutral-200 focus:border-brand-beige'
                  }`}
                />
                <button 
                  type="submit" 
                  disabled={isSubmitted}
                  className="absolute right-0 top-0 h-full px-4 hover:text-brand-beige transition-colors disabled:opacity-50"
                >
                  {isSubmitted ? <Check size={20} className="text-green-600" /> : <ArrowRight size={20} />}
                </button>
              </div>
              {error && (
                <p className="text-red-500 text-xs mt-2 font-mono">{error}</p>
              )}
              {isSubmitted && (
                <p className="text-green-600 text-xs mt-2 font-mono">Thank you for subscribing!</p>
              )}
            </form>
          </div>
          
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-display font-bold text-xl mb-6">Address</h3>
              <address className="not-italic text-neutral-500">
                Lagos, Nigeria
              </address>
            </div>
            <div>
              <h3 className="font-display font-bold text-xl mb-6">Socials</h3>
              <div className="flex flex-col space-y-4">
                <a 
                  href="https://www.instagram.com/kubemediaproductions?igsh=MXh0ejh4dXo4ajVjeg==" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-brand-beige transition-colors"
                >
                  <Instagram size={18} /> Instagram
                </a>
                <a 
                  href="https://www.tiktok.com/@kubemotionvisuals?_r=1&_t=ZM-92pajR1YsDk" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-brand-beige transition-colors"
                >
                  <TikTokIcon size={18} /> TikTok
                </a>
                <a 
                  href="https://youtube.com/@kubemedia1?si=OhsT6BIww7lXhBey" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-brand-beige transition-colors"
                >
                  <Youtube size={18} /> YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="container mx-auto mt-24 flex justify-between items-end border-t border-black/10 pt-8 text-sm font-mono text-neutral-500">
        <div>
          © {new Date().getFullYear()} Kube Media.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-black">Privacy Policy</a>
          <a href="#" className="hover:text-black">Terms of Service</a>
        </div>
      </footer>
    </section>
  );
};

export default Contact;