
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CourierStat } from "@/types/courier";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

interface CourierStatisticsChartProps {
  data: CourierStat;
}

const COLORS = ["#22c55e", "#ef4444"];

const CourierStatisticsChart = ({ data }: CourierStatisticsChartProps) => {
  const chartData = [
    { name: "Successful", value: data.success_parcel },
    { name: "Cancelled", value: data.cancelled_parcel },
  ];

  return (
    <Card>
      <CardHeader className="bg-slate-50 border-b">
        <CardTitle className="text-lg">Delivery Status</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-3 mb-4">
          <div className="flex justify-between items-center px-3 py-2 bg-slate-50 rounded-md">
            <span className="font-medium">Total Parcels:</span>
            <span className="font-bold">{data.total_parcel}</span>
          </div>
          <div className="flex justify-between items-center px-3 py-2 bg-green-50 text-green-800 rounded-md">
            <span className="font-medium">Successful:</span>
            <span className="font-bold">{data.success_parcel}</span>
          </div>
          <div className="flex justify-between items-center px-3 py-2 bg-red-50 text-red-800 rounded-md">
            <span className="font-medium">Cancelled:</span>
            <span className="font-bold">{data.cancelled_parcel}</span>
          </div>
        </div>

        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default CourierStatisticsChart;
