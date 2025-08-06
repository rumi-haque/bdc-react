
import { useIsMobile } from "@/hooks/use-mobile";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { cn } from "@/lib/utils";
import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";

const Layout = () => {
  const isMobile = useIsMobile();
  const [mounted, setMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  
  // This ensures hydration matching with server state
  useEffect(() => {
    setMounted(true);
  }, []);

  // Reset sidebar state when screen size changes
  useEffect(() => {
    setSidebarOpen(!isMobile);
  }, [isMobile]);
  
  if (!mounted) {
    return null;
  }

  // Toggle sidebar function to pass to components
  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };
  
  return (
    <div className="min-h-screen flex bg-background">
      {/* Overlay for mobile when sidebar is open */}
      {isMobile && sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-30 animate-fade-in"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
      
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      
      <div className={cn(
        "flex-1 flex flex-col transition-all duration-300",
        !isMobile && sidebarOpen && "ml-64", 
        isMobile && "w-full"
      )}>
        <Header toggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen} />
        
        <main className="flex-1 p-3 sm:p-4 md:p-6 lg:p-8 overflow-y-auto animate-fade-in">
          <div className="container max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
        
        <footer className="py-3 px-4 sm:py-4 sm:px-6 border-t text-center text-xs sm:text-sm text-muted-foreground">
          Copyright © {new Date().getFullYear()} Courier Order Ratio Checker. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default Layout;
