
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: LucideIcon;
  value: string | number;
  label: string;
  className?: string;
  iconColor?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

const StatCard = ({ 
  icon: Icon, 
  value, 
  label, 
  className,
  iconColor = "text-primary bg-primary/10",
  trend 
}: StatCardProps) => {
  return (
    <div className={cn("dashboard-card stat-card", className)}>
      <div className="flex justify-between items-start">
        <div className={cn("rounded-full p-2 w-fit", iconColor)}>
          <Icon className="h-5 w-5" />
        </div>
        
        {trend && (
          <div className={cn(
            "text-xs font-medium flex items-center px-2 py-0.5 rounded",
            trend.isPositive ? "text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400" : "text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400"
          )}>
            {trend.isPositive ? "+" : "-"}{trend.value}%
          </div>
        )}
      </div>
      
      <div className="stat-value">{value}</div>
      
      <div className="stat-label">{label}</div>
    </div>
  );
};

export default StatCard;
