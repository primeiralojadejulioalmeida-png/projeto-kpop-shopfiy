const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Main gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900" />
      
      {/* Large floating gradient spheres matching the image */}
      <div className="absolute w-80 h-80 rounded-full bg-gradient-to-br from-purple-400/30 to-pink-500/20 blur-xl top-1/4 left-1/4 animate-float" 
           style={{ animationDelay: '0s', animationDuration: '8s' }} />
      
      <div className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-pink-400/25 to-purple-500/15 blur-xl top-1/2 right-1/4 animate-float" 
           style={{ animationDelay: '-3s', animationDuration: '10s' }} />
      
      <div className="absolute w-64 h-64 rounded-full bg-gradient-to-br from-purple-500/35 to-blue-500/20 blur-xl bottom-1/3 left-1/3 animate-float" 
           style={{ animationDelay: '-6s', animationDuration: '7s' }} />
      
      <div className="absolute w-72 h-72 rounded-full bg-gradient-to-br from-pink-500/30 to-purple-400/25 blur-xl top-1/3 right-1/3 animate-float" 
           style={{ animationDelay: '-2s', animationDuration: '9s' }} />
      
      <div className="absolute w-52 h-52 rounded-full bg-gradient-to-br from-purple-400/40 to-pink-400/25 blur-xl bottom-1/4 right-1/4 animate-float" 
           style={{ animationDelay: '-4s', animationDuration: '6s' }} />
      
      {/* Smaller accent spheres */}
      <div className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-purple-300/50 to-pink-300/30 blur-md top-20 right-20 animate-float" 
           style={{ animationDelay: '-1s', animationDuration: '5s' }} />
      
      <div className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-pink-300/45 to-purple-300/35 blur-md bottom-20 left-20 animate-float" 
           style={{ animationDelay: '-5s', animationDuration: '4s' }} />
      
      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-black/20" />
    </div>
  );
};

export default AnimatedBackground;