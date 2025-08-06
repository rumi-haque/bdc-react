
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Report } from "@/types/courier";
import { useIsMobile } from "@/hooks/use-mobile";

interface ReportsListProps {
  reports: Report[];
}

const ReportsList = ({ reports }: ReportsListProps) => {
  const isMobile = useIsMobile();
  
  return (
    <Card>
      <CardHeader className={`bg-slate-50 border-b ${isMobile ? 'p-3 sm:p-4' : 'p-5'}`}>
        <CardTitle className="font-heading text-lg">Reports</CardTitle>
      </CardHeader>
      <CardContent className={`p-0`}>
        {reports.length === 0 ? (
          <div className="p-4 text-center text-muted-foreground">
            No reports found for this number
          </div>
        ) : (
          <div className="divide-y">
            {reports.map((report) => (
              <div key={report.id} className="p-4">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-2">
                  <h3 className="font-semibold text-base sm:text-lg">{report.name}</h3>
                  <p className="text-xs sm:text-sm bg-slate-100 px-2 py-1 rounded-full text-muted-foreground self-start">
                    {report.phone}
                  </p>
                </div>
                <p className="text-sm sm:text-base">{report.details}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ReportsList;
