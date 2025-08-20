const KoreanListenerAnimation = () => {
  return (
    <div className="absolute right-8 bottom-24 hidden lg:block">
      <div className="relative">
        {/* Sound waves */}
        <div className="absolute -left-16 top-4">
          <div className="flex space-x-1">
            <div className="w-1 h-8 bg-purple-400/60 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
            <div className="w-1 h-12 bg-purple-300/80 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-1 h-6 bg-purple-400/60 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            <div className="w-1 h-10 bg-purple-300/80 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
            <div className="w-1 h-4 bg-purple-400/60 rounded-full animate-pulse" style={{ animationDelay: '0.8s' }}></div>
          </div>
        </div>

        {/* Character */}
        <div className="relative animate-sway">
          {/* Head */}
          <div className="w-16 h-20 bg-gradient-to-b from-purple-200 to-purple-100 rounded-full relative mb-2">
            {/* Hair */}
            <div className="absolute -top-2 -left-2 w-20 h-16 bg-gradient-to-b from-purple-900 to-purple-800 rounded-full"></div>
            
            {/* Face features */}
            <div className="absolute top-6 left-4 w-2 h-2 bg-purple-900 rounded-full"></div>
            <div className="absolute top-6 right-4 w-2 h-2 bg-purple-900 rounded-full"></div>
            <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-purple-800 rounded-full"></div>
            <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-purple-800/50 rounded-full"></div>
            
            {/* Headphones */}
            <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-18 h-4 border-2 border-purple-400 rounded-full"></div>
            <div className="absolute top-4 -left-2 w-6 h-6 bg-purple-500 rounded-full border-2 border-purple-300"></div>
            <div className="absolute top-4 -right-2 w-6 h-6 bg-purple-500 rounded-full border-2 border-purple-300"></div>
          </div>

          {/* Body */}
          <div className="w-12 h-16 bg-gradient-to-b from-purple-300 to-purple-400 rounded-lg mx-auto">
            {/* Arms */}
            <div className="absolute top-20 -left-2 w-8 h-3 bg-purple-300 rounded-full transform rotate-12"></div>
            <div className="absolute top-20 -right-2 w-8 h-3 bg-purple-300 rounded-full transform -rotate-12"></div>
          </div>
        </div>

        {/* Floating music notes */}
        <div className="absolute -top-8 left-8">
          <div className="animate-float-music">
            <div className="text-purple-300 text-2xl">♪</div>
          </div>
        </div>
        <div className="absolute -top-4 right-2">
          <div className="animate-float-music" style={{ animationDelay: '-1s' }}>
            <div className="text-purple-400 text-lg">♫</div>
          </div>
        </div>
        <div className="absolute -top-12 left-4">
          <div className="animate-float-music" style={{ animationDelay: '-2s' }}>
            <div className="text-purple-200 text-sm">♪</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KoreanListenerAnimation;