
import { Menu, X } from "lucide-react";

interface MobileSidebarToggleProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

const MobileSidebarToggle = ({ isOpen, toggleSidebar }: MobileSidebarToggleProps) => {
  return (
    <button 
      onClick={toggleSidebar}
      className="fixed top-4 left-4 z-50 bg-primary text-primary-foreground p-2.5 rounded-lg shadow-md"
      aria-label={isOpen ? "Close menu" : "Open menu"}
    >
      {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
    </button>
  );
};

export default MobileSidebarToggle;
