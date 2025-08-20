import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Play, Pause, SkipForward, Volume2 } from "lucide-react";

const SearchInterface = () => {
  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-40">
      <div className="bg-purple-900/30 backdrop-blur-xl rounded-2xl p-6 w-96 border border-purple-400/20 shadow-2xl shadow-purple-500/20">
        {/* Search input */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-purple-300" />
          <Input 
            placeholder="Search..." 
            className="pl-10 bg-purple-800/30 border-purple-400/30 text-purple-100 placeholder:text-purple-400 focus:border-purple-300 focus:ring-purple-300/20"
          />
        </div>
        
        {/* Control buttons matching a media player style */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="sm" 
              className="w-8 h-8 p-0 text-purple-300 hover:text-purple-200 hover:bg-purple-700/30"
            >
              <Play className="w-4 h-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="w-8 h-8 p-0 text-purple-300 hover:text-purple-200 hover:bg-purple-700/30"
            >
              <Pause className="w-4 h-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="w-8 h-8 p-0 text-purple-300 hover:text-purple-200 hover:bg-purple-700/30"
            >
              <SkipForward className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="flex items-center space-x-2">
            <Volume2 className="w-4 h-4 text-purple-300" />
            <div className="w-16 h-1 bg-purple-700 rounded-full overflow-hidden">
              <div className="w-8 h-full bg-purple-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchInterface;