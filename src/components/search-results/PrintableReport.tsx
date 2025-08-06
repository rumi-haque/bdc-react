
import { Card, CardContent } from "@/components/ui/card";
import CourierStatisticsTable from "@/components/search-results/CourierStatisticsTable";
import CourierStatisticsChart from "@/components/search-results/CourierStatisticsChart";
import ReportsList from "@/components/search-results/ReportsList";
import { CourierStat, Report } from "@/types/courier";
import NoticeCard from "./NoticeCard";

interface PrintableReportProps {
  phoneNumber: string;
  stats: Record<string, CourierStat>;
  reports: Report[];
  searchType: string;
}

const PrintableReport = ({ phoneNumber, stats, reports, searchType }: PrintableReportProps) => {
  return (
    <div id="printable-report" className="p-10 bg-white max-w-[800px] mx-auto">
      {/* Company Logo */}
      <div className="flex justify-center mb-8">
        <div className="flex flex-col items-center">
          <img 
            src="https://placehold.co/200x80/9b87f5/FFFFFF/png?text=Company+Logo" 
            alt="Company Logo" 
            className="h-16"
          />
          <h2 className="text-lg text-gray-600 mt-2">Courier Search Service</h2>
        </div>
      </div>
      
      {/* Report Header */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold mb-2">Phone Number Report</h1>
        <p className="text-gray-600 font-medium text-lg">{phoneNumber}</p>
        <p className="text-sm text-gray-500">Generated on {new Date().toLocaleDateString()}</p>
      </div>
      
      {/* Notice for high-risk numbers */}
      {reports.length > 3 && (
        <div className="mb-8">
          <NoticeCard 
            message="Warning: This number has been flagged as high risk. Multiple reports received." 
            className="border-red-200 bg-red-50 text-red-800"
          />
        </div>
      )}

      {/* Courier Statistics */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4 pb-2 border-b">Courier Statistics</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Courier Statistics Table */}
          <div className="lg:col-span-2">
            <Card className="shadow-none border">
              <CardContent className="p-0">
                <CourierStatisticsTable data={stats} />
              </CardContent>
            </Card>
          </div>
          
          {/* Pie Chart */}
          <div className="lg:col-span-1">
            <CourierStatisticsChart data={stats.summary} />
          </div>
        </div>
      </div>
      
      {/* Fraud Reports */}
      <div className="mb-10">
        <h2 className="text-xl font-bold mb-4 pb-2 border-b">Customer Reports</h2>
        <ReportsList reports={reports} />
      </div>
      
      {/* Footer - Powered By */}
      <div className="pt-8 mt-8 border-t text-center">
        <p className="text-gray-500 text-sm">Powered by Courier Order Checker</p>
        <p className="text-gray-400 text-xs mt-1">© {new Date().getFullYear()} All Rights Reserved</p>
      </div>
    </div>
  );
};

export default PrintableReport;
