import { Link, useLocation } from "react-router-dom";
import { 
  Home, 
  Search, 
  Clock, 
  Settings, 
  FileCode, 
  LogOut, 
  CreditCard,
  BadgeCheck,
  X,
  MessageCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { SidebarGroup } from "./";
import { SidebarItemType } from "@/types/sidebar";

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar = ({ isOpen, toggleSidebar }: SidebarProps) => {
  const isMobile = useIsMobile();
  const location = useLocation();

  const mainItems: SidebarItemType[] = [
    {
      icon: <Home className="h-5 w-5" />,
      label: "Dashboard",
      path: "/",
    },
    {
      icon: <Search className="h-5 w-5" />,
      label: "Search Now",
      path: "/search",
    },
    {
      icon: <MessageCircle className="h-5 w-5" />,
      label: "AI Chat",
      path: "/ai-chat",
    }
  ];
  
  const historyItems: SidebarItemType[] = [
    {
      icon: <Clock className="h-5 w-5" />,
      label: "Search History",
      path: "/history",
    }
  ];
  
  const systemItems: SidebarItemType[] = [
    {
      icon: <FileCode className="h-5 w-5" />,
      label: "Developer/API",
      path: "/api",
    },
    {
      icon: <CreditCard className="h-5 w-5" />,
      label: "Pro Plans",
      path: "/plans",
    },
    {
      icon: <BadgeCheck className="h-5 w-5" />,
      label: "Activation",
      path: "/activation",
    },
    {
      icon: <Settings className="h-5 w-5" />,
      label: "Settings",
      path: "/settings",
    },
  ];

  const handleNavigation = () => {
    if (isMobile) {
      toggleSidebar();
    }
  };

  return (
    <aside 
      className={cn(
        "bg-sidebar fixed inset-y-0 left-0 z-40 flex flex-col w-64 transition-transform duration-300 border-r border-sidebar-border",
        !isOpen && "-translate-x-full"
      )}
    >
      <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2" onClick={handleNavigation}>
          <div className="bg-primary rounded-lg p-1">
            <div className="h-8 w-8 flex items-center justify-center">
              <svg 
                viewBox="0 0 24 24" 
                className="h-6 w-6 text-primary-foreground"
                fill="currentColor"
              >
                <path d="M12 0L4 6v12l8 6 8-6V6L12 0zm0 2.3L18 7v10l-6 4.5L6 17V7l6-4.7z" />
                <path d="M12 5L8 8v8l4 3 4-3V8l-4-3zm0 1.7L14 9v6l-2 1.5L10 15V9l2-2.3z" />
              </svg>
            </div>
          </div>
          <div>
            <h1 className="font-heading font-bold text-lg text-sidebar-foreground">Courier Order</h1>
            <p className="text-xs text-sidebar-foreground/70">Ratio Checker</p>
          </div>
        </Link>
        
        {/* Mobile close button */}
        {isMobile && (
          <button 
            onClick={toggleSidebar}
            className="p-1.5 rounded-md hover:bg-sidebar-accent/50 text-sidebar-foreground"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto py-4 space-y-1">
        <SidebarGroup title="MAIN MENU" items={mainItems} onItemClick={handleNavigation} />
        <SidebarGroup title="HISTORY" items={historyItems} onItemClick={handleNavigation} />
        <SidebarGroup title="SYSTEM" items={systemItems} onItemClick={handleNavigation} />
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <Link
          to="/logout"
          className="sidebar-item text-destructive hover:bg-destructive/10"
          onClick={handleNavigation}
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
