
import { useState } from "react";
import { toast } from "sonner";
import { CourierStat, Report } from "@/types/courier";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, AlertTriangle, CheckCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toPng } from 'html-to-image';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface SearchResultsProps {
  phoneNumber: string;
  stats: Record<string, CourierStat>;
  reports: Report[];
}

const COLORS = ["#22c55e", "#ef4444"];
const COURIER_LOGOS: Record<string, string> = {
  pathao: "https://bdcourier.com/c-logo/pathao-logo.png",
  steadfast: "https://bdcourier.com/c-logo/steadfast-logo.png",
  parceldex: "https://bdcourier.com/c-logo/parceldex-logo.png",
  redx: "https://bdcourier.com/c-logo/redx-logo.png",
  paperfly: "https://bdcourier.com/c-logo/paperfly-logo.png",
};

const SearchResults = ({ phoneNumber, stats, reports }: SearchResultsProps) => {
  const [isExporting, setIsExporting] = useState(false);

  const summary = stats.summary;
  const couriers = Object.entries(stats).filter(([key]) => key !== "summary");

  const chartData = summary ? [
    { name: "Successful", value: summary.success_parcel },
    { name: "Cancelled", value: summary.cancelled_parcel },
  ] : [];

  const handleDownload = async () => {
    const element = document.getElementById('search-results');
    if (!element) return;

    setIsExporting(true);
    try {
      const dataUrl = await toPng(element, {
        quality: 0.95,
        backgroundColor: '#ffffff',
        pixelRatio: 2,
      });
      
      const link = document.createElement('a');
      link.download = `search-result-${phoneNumber}-${new Date().getTime()}.png`;
      link.href = dataUrl;
      link.click();
      
      toast.success("Report downloaded successfully!");
    } catch (error) {
      console.error('Download error:', error);
      toast.error("Failed to download report");
    } finally {
      setIsExporting(false);
    }
  };

  const getRiskLevel = () => {
    if (!summary) return { level: 'low', color: 'green' };
    const successRate = summary.success_ratio;
    if (successRate < 60) return { level: 'high', color: 'red' };
    if (successRate < 80) return { level: 'moderate', color: 'yellow' };
    return { level: 'low', color: 'green' };
  };

  const risk = getRiskLevel();

  return (
    <div id="search-results" className="space-y-6">
      {/* Header with Download Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Search Results for {phoneNumber}</h2>
          <p className="text-muted-foreground">
            {reports.length} fraud reports found • Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
        <Button onClick={handleDownload} disabled={isExporting} className="gap-2">
          <Download className="h-4 w-4" />
          {isExporting ? "Generating..." : "Download Report"}
        </Button>
      </div>

      {/* Summary Stats */}
      {summary && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4 text-center">
              <p className="text-sm text-blue-600 font-medium">Total Orders</p>
              <p className="text-3xl font-bold text-blue-700">{summary.total_parcel}</p>
            </CardContent>
          </Card>
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4 text-center">
              <p className="text-sm text-green-600 font-medium">Successful</p>
              <p className="text-3xl font-bold text-green-700">{summary.success_parcel}</p>
            </CardContent>
          </Card>
          <Card className="bg-red-50 border-red-200">
            <CardContent className="p-4 text-center">
              <p className="text-sm text-red-600 font-medium">Cancelled</p>
              <p className="text-3xl font-bold text-red-700">{summary.cancelled_parcel}</p>
            </CardContent>
          </Card>
          <Card className="bg-purple-50 border-purple-200">
            <CardContent className="p-4 text-center">
              <p className="text-sm text-purple-600 font-medium">Success Rate</p>
              <p className="text-3xl font-bold text-purple-700">{summary.success_ratio.toFixed(2)}%</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Courier Statistics Table */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="bg-blue-600 text-white">
              <CardTitle>COURIER STATISTICS</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-blue-500 hover:bg-blue-500">
                    <TableHead className="text-white font-bold">COURIER</TableHead>
                    <TableHead className="text-white font-bold text-center">TOTAL</TableHead>
                    <TableHead className="text-white font-bold text-center">SUCCESS</TableHead>
                    <TableHead className="text-white font-bold text-center">CANCEL</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {couriers.map(([key, courier]) => (
                    <TableRow key={key}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <img
                            src={COURIER_LOGOS[key]}
                            alt={key}
                            className="w-8 h-8 object-contain bg-white rounded p-1"
                          />
                          <span className="font-medium capitalize">{key}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center font-bold">{courier.total_parcel}</TableCell>
                      <TableCell className="text-center font-bold text-green-600">{courier.success_parcel}</TableCell>
                      <TableCell className="text-center font-bold text-red-600">{courier.cancelled_parcel}</TableCell>
                    </TableRow>
                  ))}
                  {summary && (
                    <TableRow className="bg-gray-100 font-bold">
                      <TableCell className="font-bold">Total</TableCell>
                      <TableCell className="text-center font-bold">{summary.total_parcel}</TableCell>
                      <TableCell className="text-center font-bold text-green-600">{summary.success_parcel}</TableCell>
                      <TableCell className="text-center font-bold text-red-600">{summary.cancelled_parcel}</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Pie Chart */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Delivery Status</CardTitle>
            </CardHeader>
            <CardContent>
              {summary && (
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                      <span className="text-green-700">Successful:</span>
                      <span className="font-bold text-green-700">{summary.success_parcel}</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                      <span className="text-red-700">Cancelled:</span>
                      <span className="font-bold text-red-700">{summary.cancelled_parcel}</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Alerts */}
      <div className="space-y-4">
        {reports.length > 0 && (
          <Alert className="border-orange-200 bg-orange-50">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800">
              <strong>{reports.length} Fraud Reports found!</strong> This phone has a history of fraudulent or suspicious orders. Double-check before processing any new orders for this customer.
            </AlertDescription>
          </Alert>
        )}
        
        {summary && (
          <Alert className={`border-${risk.color}-200 bg-${risk.color}-50`}>
            <CheckCircle className={`h-4 w-4 text-${risk.color}-600`} />
            <AlertDescription className={`text-${risk.color}-800`}>
              <strong>{risk.level === 'high' ? 'Low' : risk.level === 'moderate' ? 'Moderate' : 'Good'} Success Rate: {summary.success_ratio.toFixed(1)}%</strong> 
              {risk.level === 'moderate' && ' This phone number has a notable number of failed/cancelled orders. Please communicate with the customer before dispatch.'}
            </AlertDescription>
          </Alert>
        )}
      </div>

      {/* Customer Reports */}
      {reports.length > 0 && (
        <Card>
          <CardHeader className="bg-purple-100">
            <CardTitle className="flex items-center gap-2">
              <span>📋</span>
              Customer Reports
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {reports.map((report) => (
                <div key={report.id} className="border border-gray-200 p-4 rounded-lg bg-white">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-lg">{report.name}</h3>
                      <Badge variant="outline">#{report.id}</Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{new Date(report.created_at).toLocaleDateString()}</div>
                      <div className="text-xs text-gray-500">User: {report.user_id}</div>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed mb-3">{report.details}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant={report.status === 1 ? "default" : "secondary"}>
                      {report.status === 1 ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SearchResults;
