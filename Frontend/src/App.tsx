import { useState, useEffect } from 'react';
import { Building2, Home, MapPin, Calendar, Bed, Maximize, Phone, Mail, ArrowRight } from 'lucide-react';

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxStyle = {
    transform: `translateY(${scrollY * 0.5}px)`,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white font-sans">
      
      {/* 1. NAVIGATION BAR */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-lg z-50 border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center transform rotate-3 hover:rotate-0 transition-transform">
              <Building2 className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              MR HOMES
            </span>
          </div>
          <div className="hidden md:flex gap-8">
            {['Home', 'Projects', 'About', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => setActiveSection(item.toLowerCase())}
                className={`transition-colors relative group ${
                  activeSection === item.toLowerCase() ? 'text-white' : 'text-slate-300'
                }`}
              >
                {item}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300 ${
                  activeSection === item.toLowerCase() ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 animate-pulse"></div>
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse" style={parallaxStyle}></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" style={{ ...parallaxStyle, animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
              <span className="text-sm font-semibold text-blue-300">🏆 Premium Real Estate</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-bold leading-tight">
              Your Dream <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Home Awaits</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Discover luxury living in Bargarh, Odisha with MR HOMES. Experience modern architecture and premium amenities.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2">
                Explore Projects <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-slate-800/50 border border-slate-700 rounded-lg font-semibold hover:bg-slate-700/50 backdrop-blur-sm transition-all duration-300">
                Contact Us
              </button>
            </div>
          </div>

          {/* 3. 3D CARD COMPONENT */}
          <div className="relative" style={{ perspective: '1000px' }}>
            <div className="relative transition-transform duration-700 hover:rotate-y-12" style={{ transformStyle: 'preserve-3d' }}>
              <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 shadow-2xl hover:shadow-purple-500/30 transition-shadow duration-500">
                <div className="relative space-y-6">
                  <div className="w-full h-48 bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl flex items-center justify-center overflow-hidden">
                    <Building2 className="w-32 h-32 text-white/20" />
                    <div className="absolute inset-0 bg-black/20"></div>
                  </div>
                  <h3 className="text-2xl font-bold">Dr. JR Enclave</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-slate-300">
                      <MapPin className="w-4 h-4 text-blue-400" /> Bargarh, Odisha
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <Calendar className="w-4 h-4 text-purple-400" /> Ready by 2028
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg text-sm font-semibold">2 BHK</span>
                    <span className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-lg text-sm font-semibold">3 BHK</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-10 w-20 h-20 bg-blue-500/20 rounded-lg backdrop-blur-sm border border-blue-500/30 flex items-center justify-center animate-bounce">
          <Home className="w-10 h-10 text-blue-400" />
        </div>
      </section>

      {/* 4. FEATURED PROJECT SECTION */}
      <section className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">
              Featured <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Project</span>
            </h2>
            <p className="text-slate-400 text-lg">Our flagship development in Bargarh</p>
          </div>

          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-3xl overflow-hidden border border-slate-700/50 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-96 md:h-auto bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center overflow-hidden group">
                <Building2 className="w-48 h-48 text-white/30 relative z-10 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
              </div>

              <div className="p-12 space-y-6">
                <div className="inline-block px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full">
                  <span className="text-sm font-semibold text-green-400">🎯 Now Selling</span>
                </div>
                <h3 className="text-4xl font-bold">Dr. JR Enclave</h3>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Experience luxury living in our premium residential project. Modern architecture meets comfort with world-class amenities and strategic location.
                </p>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-blue-400">
                      <MapPin className="w-5 h-5" /> <span className="font-semibold">Location</span>
                    </div>
                    <p className="text-slate-300">Bargarh, Odisha</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-purple-400">
                      <Calendar className="w-5 h-5" /> <span className="font-semibold">Completion</span>
                    </div>
                    <p className="text-slate-300">2028</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-pink-400">
                      <Bed className="w-5 h-5" /> <span className="font-semibold">Configurations</span>
                    </div>
                    <p className="text-slate-300">2 BHK & 3 BHK</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-green-400">
                      <Maximize className="w-5 h-5" /> <span className="font-semibold">Status</span>
                    </div>
                    <p className="text-slate-300">Under Construction</p>
                  </div>
                </div>

                <button className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                  Schedule Site Visit <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONTACT SECTION */}
      <section className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto relative">
          <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-3xl p-12 border border-slate-700/50 shadow-2xl">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
              <p className="text-slate-400">Ready to find your dream home? Contact us today!</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 p-6 bg-slate-800/50 rounded-xl border border-slate-700/50 hover:border-blue-500/50 transition-colors group">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <Phone className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Call Us</p>
                  <p className="font-semibold">+91 9178111112</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-6 bg-slate-800/50 rounded-xl border border-slate-700/50 hover:border-purple-500/50 transition-colors group">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                  <Mail className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Email Us</p>
                  <p className="font-semibold">info@mrhomes.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="py-12 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              MR HOMES
            </span>
          </div>
          <p className="text-slate-400 mb-4">Building Dreams, Creating Homes</p>
          <p className="text-slate-500 text-sm">© 2026 MR HOMES. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}