import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-black py-20 text-white border-t border-white/5 relative z-20">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-8">
          
          <div className="space-y-4">
            <h3 className="font-orbitron text-xl font-bold tracking-widest text-ferrari-red">FERRARI DRIFT</h3>
            <p className="text-sm font-light text-gray-400">
              The ultimate cinematic driving experience. Pure mechanical emotion captured in every frame.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-orbitron text-sm font-semibold tracking-wider text-white">EXPERIENCE</h4>
            <ul className="space-y-2 text-sm font-light text-gray-400">
              <li><a href="#" className="hover:text-ferrari-red transition-colors">The Drift</a></li>
              <li><a href="#" className="hover:text-ferrari-red transition-colors">Performance</a></li>
              <li><a href="#" className="hover:text-ferrari-red transition-colors">Engineering</a></li>
              <li><a href="#" className="hover:text-ferrari-red transition-colors">Design</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-orbitron text-sm font-semibold tracking-wider text-white">MODELS</h4>
            <ul className="space-y-2 text-sm font-light text-gray-400">
              <li><a href="#" className="hover:text-ferrari-red transition-colors">F8 Tributo</a></li>
              <li><a href="#" className="hover:text-ferrari-red transition-colors">SF90 Stradale</a></li>
              <li><a href="#" className="hover:text-ferrari-red transition-colors">296 GTB</a></li>
              <li><a href="#" className="hover:text-ferrari-red transition-colors">812 Superfast</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-orbitron text-sm font-semibold tracking-wider text-white">NEWSLETTER</h4>
            <p className="text-sm font-light text-gray-400">Stay updated on the latest adrenaline drops.</p>
            <form className="mt-4 flex flex-col space-y-3 sm:flex-row sm:space-y-0 text-white">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full border-b border-gray-700 bg-transparent py-2 text-sm placeholder-gray-600 focus:border-ferrari-red focus:outline-none transition-colors"
                required
              />
              <button 
                type="submit" 
                className="font-orbitron text-sm font-semibold uppercase tracking-widest text-ferrari-red sm:ml-4 hover:text-white transition-colors"
              >
                JOIN
              </button>
            </form>
          </div>

        </div>
        
        <div className="mt-20 flex flex-col items-center justify-between border-t border-white/5 pt-8 sm:flex-row text-xs font-light text-gray-600">
          <p>&copy; {new Date().getFullYear()} Ferrari Drift Experience. All rights reserved.</p>
          <div className="mt-4 flex space-x-4 sm:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
