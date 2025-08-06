
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { CourierStat } from "@/types/courier";
import { useIsMobile } from "@/hooks/use-mobile";
import { Card } from "@/components/ui/card";

interface CourierStatisticsTableProps {
  data: Record<string, CourierStat>;
}

const COURIER_LOGOS: Record<string, string> = {
  pathao: "https://pathao.com/wp-content/uploads/2018/12/Pathao-Logo.png",
  steadfast: "https://play-lh.googleusercontent.com/n9g7xC5rSxPVBcgHOhRLCeQXFj-ZqzJGRkFEwJlGLkmdzRxJbPsJLFxKGYxgGEJYvg=w240-h480-rw",
  redx: "https://www.redx.com.bd/images/redx-logo.svg",
  paperfly: "https://paperfly.com.bd/public/images/homepage/logo-with-text.svg",
};

const CourierStatisticsTable = ({ data }: CourierStatisticsTableProps) => {
  // Filter out the summary from regular couriers
  const couriers = Object.entries(data).filter(([key]) => key !== "summary");
  const summary = data.summary;
  const isMobile = useIsMobile();

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <Table className="border">
          <TableHeader>
            <TableRow className="bg-slate-50">
              <TableHead>Courier</TableHead>
              <TableHead className="text-center">Total</TableHead>
              <TableHead className="text-center">Successful</TableHead>
              <TableHead className="text-center">Cancelled</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {couriers.map(([key, courier]) => (
              <TableRow key={key}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-md overflow-hidden flex items-center justify-center bg-white">
                      <img
                        src={COURIER_LOGOS[key]}
                        alt={key}
                        className="h-6 w-6 object-contain"
                      />
                    </div>
                    <span className="font-medium capitalize">{key}</span>
                  </div>
                </TableCell>
                <TableCell className="text-center font-medium">
                  {courier.total_parcel}
                </TableCell>
                <TableCell className="text-center text-green-600 font-medium">
                  {courier.success_parcel}
                </TableCell>
                <TableCell className="text-center text-red-600 font-medium">
                  {courier.cancelled_parcel}
                </TableCell>
              </TableRow>
            ))}
            
            {/* Summary row */}
            {summary && (
              <TableRow className="bg-slate-50 border-t-2">
                <TableCell className="font-bold">Total</TableCell>
                <TableCell className="text-center font-bold">
                  {summary.total_parcel}
                </TableCell>
                <TableCell className="text-center text-green-600 font-bold">
                  {summary.success_parcel}
                </TableCell>
                <TableCell className="text-center text-red-600 font-bold">
                  {summary.cancelled_parcel}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      
      {/* Success Rate Bar */}
      {summary && (
        <Card className="overflow-hidden border">
          <div className="flex text-white text-sm">
            <div 
              className="bg-green-500 text-center py-2"
              style={{width: `${summary.success_ratio}%`}}
            >
              {summary.success_ratio.toFixed(1)}% Successful
            </div>
            <div 
              className="bg-red-500 text-center py-2"
              style={{width: `${100 - summary.success_ratio}%`}}
            >
              {(100 - summary.success_ratio).toFixed(1)}% Failed
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default CourierStatisticsTable;
