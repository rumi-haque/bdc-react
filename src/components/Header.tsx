
import { Bell, Menu, User, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

interface HeaderProps {
  toggleSidebar: () => void;
  sidebarOpen: boolean;
}

const Header = ({ toggleSidebar, sidebarOpen }: HeaderProps) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const isMobile = useIsMobile();
  const profileRef = useRef<HTMLDivElement>(null);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-background sticky top-0 z-30 flex items-center justify-between h-14 sm:h-16 px-3 sm:px-4 border-b">
      {/* Mobile sidebar toggle */}
      {isMobile && (
        <button 
          onClick={toggleSidebar} 
          className="mr-2 p-2 rounded-lg hover:bg-accent transition-colors"
          aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      )}
      
      <div className="flex-1"></div>
      
      <div className="flex items-center space-x-2 sm:space-x-4">
        <ThemeToggle />
        
        <button className="relative p-1.5 sm:p-2 rounded-full hover:bg-accent transition-colors">
          <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-destructive rounded-full"></span>
        </button>
        
        <div className="relative" ref={profileRef}>
          <button 
            className="flex items-center space-x-2"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            aria-haspopup="true"
            aria-expanded={isProfileOpen}
          >
            <div className="bg-secondary rounded-full p-1">
              <User className="h-5 w-5 sm:h-6 sm:w-6 text-secondary-foreground" />
            </div>
          </button>
          
          {isProfileOpen && (
            <div className={cn(
              "absolute right-0 mt-2 w-48 sm:w-56 bg-popover border rounded-lg shadow-lg p-2",
              "animate-fade-in z-40"
            )}>
              <div className="p-2 text-sm">
                <div className="font-medium">User Name</div>
                <div className="text-muted-foreground text-xs">user@example.com</div>
              </div>
              <div className="border-t my-1"></div>
              <a href="/settings" className="block p-2 text-sm rounded-md hover:bg-accent">Account Settings</a>
              <a href="/logout" className="block p-2 text-sm rounded-md hover:bg-destructive/10 text-destructive">Logout</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
