import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center relative px-6 overflow-hidden">
      {/* Background geometric shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 border border-purple-500/20 rounded-full animate-spin-slow"></div>
        <div className="absolute bottom-32 right-32 w-24 h-24 border border-pink-500/20 rounded-lg rotate-45 animate-pulse-breath"></div>
        <div className="absolute top-1/2 left-10 w-16 h-16 bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-full animate-float-x"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Main title with staggered animation */}
        <div className="overflow-hidden mb-6">
          <h1 className={`text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 tracking-wider transform transition-all duration-1000 ease-out ${
            isLoaded 
              ? 'translate-y-0 opacity-100' 
              : 'translate-y-full opacity-0'
          }`}>
            GODHEINY
          </h1>
        </div>
        
        {/* Subtitle with delayed animation */}
        <div className={`transform transition-all duration-1000 ease-out delay-300 ${
          isLoaded 
            ? 'translate-y-0 opacity-100' 
            : 'translate-y-8 opacity-0'
        }`}>
          <p className="text-purple-300/80 text-lg md:text-xl mb-8 font-light tracking-wide">
            Digital Creator • Portfolio • Web Development
          </p>
        </div>
        
        {/* Left side content with slide animation */}
        <div className={`absolute left-8 top-1/2 transform -translate-y-1/2 text-left hidden lg:block transition-all duration-1000 ease-out delay-500 ${
          isLoaded 
            ? 'translate-x-0 opacity-100' 
            : '-translate-x-full opacity-0'
        }`}>
          <div className="space-y-3 backdrop-blur-sm bg-white/5 p-6 rounded-xl border border-purple-500/20">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse-glow"></div>
              <span className="text-purple-300 text-sm font-medium">Digital Creator</span>
            </div>
            <div className="text-purple-400/70 text-sm pl-4 space-y-1">
              <div className="hover:text-purple-300 transition-colors cursor-pointer">Creative Portfolio</div>
              <div className="hover:text-purple-300 transition-colors cursor-pointer">Web Development</div>
              <div className="hover:text-purple-300 transition-colors cursor-pointer">UI/UX Design</div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="mt-4 border-purple-400/50 text-purple-300 hover:bg-purple-500/20 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 group"
            >
              <span className="group-hover:scale-105 transition-transform">Explore Portfolio</span>
            </Button>
          </div>
        </div>
        
        {/* Central geometric icon with enhanced animations */}
        <div className={`mx-auto mt-8 mb-12 transform transition-all duration-1000 ease-out delay-700 ${
          isLoaded 
            ? 'translate-y-0 opacity-100 scale-100' 
            : 'translate-y-8 opacity-0 scale-75'
        }`}>
          <div className="relative w-20 h-20 mx-auto group cursor-pointer">
            {/* Outer glow ring */}
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full animate-pulse-ring"></div>
            
            {/* Main shape */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg transform rotate-45 animate-pulse-glow group-hover:scale-110 transition-all duration-500"></div>
            
            {/* Inner cutout */}
            <div className="absolute inset-2 bg-purple-900/90 rounded transform rotate-45 group-hover:bg-purple-800/90 transition-colors"></div>
            
            {/* Center accent */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 border-2 border-purple-300 transform -rotate-45 group-hover:border-white transition-all duration-300"></div>
            </div>
            
            {/* Corner sparkles */}
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full opacity-80 animate-ping"></div>
            <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-purple-300 rounded-full opacity-60 animate-ping" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
        
        {/* CTA Button with delayed entrance */}
        <div className={`transform transition-all duration-1000 ease-out delay-1000 ${
          isLoaded 
            ? 'translate-y-0 opacity-100' 
            : 'translate-y-8 opacity-0'
        }`}>
          <Button 
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-3 rounded-full shadow-2xl shadow-purple-500/25 hover:shadow-purple-500/40 transform hover:scale-105 transition-all duration-300 border-0"
          >
            <span className="mr-2">Começar Agora</span>
            <span className="text-lg">→</span>
          </Button>
        </div>
        
        {/* Enhanced floating decorative elements */}
        <div className={`absolute top-1/4 left-1/4 transition-all duration-1000 delay-1200 ${isLoaded ? 'opacity-80' : 'opacity-0'}`}>
          <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-float-gentle shadow-lg shadow-purple-400/50"></div>
        </div>
        
        <div className={`absolute top-3/4 right-1/4 transition-all duration-1000 delay-1400 ${isLoaded ? 'opacity-60' : 'opacity-0'}`}>
          <div className="w-4 h-4 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full animate-float-gentle shadow-lg shadow-pink-400/50" style={{ animationDelay: '-2s' }}></div>
        </div>
        
        <div className={`absolute bottom-1/4 left-1/3 transition-all duration-1000 delay-1600 ${isLoaded ? 'opacity-90' : 'opacity-0'}`}>
          <div className="w-2 h-2 bg-gradient-to-r from-purple-300 to-pink-300 rounded-full animate-float-gentle shadow-lg shadow-purple-300/50" style={{ animationDelay: '-1s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;