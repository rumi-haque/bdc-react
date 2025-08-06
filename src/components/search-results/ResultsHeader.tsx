
import { CourierStat, Report } from "@/types/courier";
import ExportButtons from "./ExportButtons";

interface ResultsHeaderProps {
  phoneNumber: string;
  reports: Report[];
  searchType: string;
  onExport: (type: "pdf" | "png") => void;
  isExporting: boolean;
}

const ResultsHeader = ({ 
  phoneNumber, 
  reports, 
  searchType, 
  onExport, 
  isExporting 
}: ResultsHeaderProps) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h2 className="text-xl font-bold mb-1">Search Results for {phoneNumber}</h2>
        <p className="text-muted-foreground text-sm">
          {reports.length} reports found
        </p>
      </div>
      
      {searchType === "paid" && (
        <ExportButtons onExport={onExport} isExporting={isExporting} />
      )}
    </div>
  );
};

export default ResultsHeader;
