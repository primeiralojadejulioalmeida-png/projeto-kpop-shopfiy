const FloatingElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {/* Small floating dots */}
      <div className="absolute top-20 left-20 w-2 h-2 bg-primary/40 rounded-full animate-drift"></div>
      <div className="absolute top-40 right-32 w-1 h-1 bg-accent/50 rounded-full animate-float"></div>
      <div className="absolute bottom-32 left-16 w-3 h-3 bg-primary/30 rounded-full animate-drift" 
           style={{ animationDelay: '-3s' }}></div>
      <div className="absolute top-1/3 right-20 w-2 h-2 bg-accent/40 rounded-full animate-float" 
           style={{ animationDelay: '-1.5s' }}></div>
      <div className="absolute bottom-20 right-40 w-1 h-1 bg-primary/60 rounded-full animate-drift" 
           style={{ animationDelay: '-4s' }}></div>
      
      {/* Geometric shapes */}
      <div className="absolute top-1/4 left-10 w-8 h-8 border border-primary/20 rotate-45 animate-float" 
           style={{ animationDelay: '-2s' }}></div>
      <div className="absolute bottom-1/3 right-12 w-6 h-6 border border-accent/30 animate-drift" 
           style={{ animationDelay: '-5s' }}></div>
    </div>
  );
};

export default FloatingElements;