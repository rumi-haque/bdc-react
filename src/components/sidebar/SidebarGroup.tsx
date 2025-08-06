
import { SidebarItem } from "./";
import { SidebarItemType } from "@/types/sidebar";

interface SidebarGroupProps {
  title: string;
  items: SidebarItemType[];
  onItemClick?: () => void;
}

const SidebarGroup = ({ title, items, onItemClick }: SidebarGroupProps) => {
  return (
    <div className="sidebar-group mb-6">
      <div className="sidebar-group-title mb-2 px-4">{title}</div>
      <div className="space-y-1.5">
        {items.map((item) => (
          <SidebarItem
            key={item.path}
            icon={item.icon}
            label={item.label}
            path={item.path}
            subItems={item.subItems}
            onClick={onItemClick}
          />
        ))}
      </div>
    </div>
  );
};

export default SidebarGroup;
