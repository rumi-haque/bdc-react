
export interface SubItem {
  label: string;
  path: string;
}

export interface SidebarItemType {
  icon: React.ReactNode;
  label: string;
  path: string;
  subItems?: SubItem[];
}
