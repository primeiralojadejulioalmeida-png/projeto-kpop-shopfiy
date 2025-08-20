import { Button } from "@/components/ui/button";

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo - minimal like in the image */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg shadow-lg shadow-purple-500/30"></div>
        </div>
        
        {/* Navigation Items - matching the image layout */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-purple-200/80 hover:text-purple-200 transition-colors text-sm">
            Portfolio
          </a>
          <a href="#" className="text-purple-200/80 hover:text-purple-200 transition-colors text-sm">
            About
          </a>
          <a href="#" className="text-purple-200/80 hover:text-purple-200 transition-colors text-sm">
            Skills
          </a>
          <a href="#" className="text-purple-200/80 hover:text-purple-200 transition-colors text-sm">
            Experience
          </a>
          <a href="#" className="text-purple-200/80 hover:text-purple-200 transition-colors text-sm">
            Just love
          </a>
          <Button 
            variant="outline" 
            size="sm" 
            className="border-purple-400/50 text-purple-200 hover:bg-purple-500/20 hover:border-purple-300"
          >
            Contact
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;