
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface SubItem {
  label: string;
  path: string;
}

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  path: string;
  subItems?: SubItem[];
  onClick?: () => void;
}

const SidebarItem = ({ icon, label, path, subItems, onClick }: SidebarItemProps) => {
  const location = useLocation();
  const isActive = location.pathname === path;
  const hasSubItems = subItems && subItems.length > 0;
  
  return hasSubItems ? (
    <Collapsible key={path} className="w-full">
      <CollapsibleTrigger className={cn(
        "sidebar-item w-full",
        isActive && "active"
      )}>
        {icon}
        <span className="flex-1">{label}</span>
        <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent className="pl-8 space-y-1 mt-1">
        {subItems?.map((subItem) => {
          const isSubActive = location.pathname === subItem.path;
          return (
            <Link
              key={subItem.path}
              to={subItem.path}
              className={cn(
                "flex items-center h-8 text-sm rounded-lg px-3 py-1.5 text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors",
                isSubActive && "bg-sidebar-accent text-sidebar-foreground"
              )}
              onClick={onClick}
            >
              <ChevronRight className="h-3 w-3 mr-2 shrink-0" />
              <span>{subItem.label}</span>
            </Link>
          );
        })}
      </CollapsibleContent>
    </Collapsible>
  ) : (
    <Link
      to={path}
      className={cn(
        "sidebar-item",
        isActive && "active"
      )}
      onClick={onClick}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
};

export default SidebarItem;
