
import { Card, CardContent } from "@/components/ui/card";
import NoticeCard from "@/components/search-results/NoticeCard";
import CourierStatisticsTable from "@/components/search-results/CourierStatisticsTable";
import CourierStatisticsChart from "@/components/search-results/CourierStatisticsChart";
import ReportsList from "@/components/search-results/ReportsList";
import { CourierStat, Report } from "@/types/courier";

interface ResultsContentProps {
  reports: Report[];
  stats: Record<string, CourierStat>;
}

const ResultsContent = ({ reports, stats }: ResultsContentProps) => {
  return (
    <>
      {/* Notice for high-risk numbers */}
      {reports.length > 3 && (
        <NoticeCard 
          message="Warning: This number has been flagged as high risk. Multiple reports received." 
          className="border-red-200 bg-red-50 text-red-800"
        />
      )}

      {/* Courier Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Courier Statistics Table */}
        <div className="lg:col-span-2">
          <Card>
            <CardContent className={`p-0`}>
              <CourierStatisticsTable data={stats} />
            </CardContent>
          </Card>
        </div>
        
        {/* Pie Chart */}
        <div className="lg:col-span-1">
          <CourierStatisticsChart data={stats.summary} />
        </div>
      </div>
      
      {/* Fraud Reports */}
      <ReportsList reports={reports} />
    </>
  );
};

export default ResultsContent;
