
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

interface SearchResultsHeaderProps {
  onBack: () => void;
}

const SearchResultsHeader = ({ onBack }: SearchResultsHeaderProps) => {
  const isMobile = useIsMobile();
  
  return (
    <div className="flex justify-between items-center flex-wrap gap-2">
      <Button 
        variant="outline" 
        onClick={onBack} 
        size={isMobile ? "sm" : "default"}
        className="gap-1.5 h-9 sm:h-10"
      >
        <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        ফিরে যান
      </Button>

      <Button 
        variant="outline" 
        size={isMobile ? "sm" : "default"}
        className="gap-1.5 h-9 sm:h-10"
      >
        <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        <span className="whitespace-nowrap">রিপোর্ট ডাউনলোড</span>
      </Button>
    </div>
  );
};

export default SearchResultsHeader;
