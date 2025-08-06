
import { Button } from "@/components/ui/button";
import { TableRow, TableCell } from "@/components/ui/table";
import { ExternalLink } from "lucide-react";
import { CourierData, STATUS_COLORS, getStatusText } from "@/types/courier";

interface CourierTableRowProps {
  item: CourierData;
}

const CourierTableRow = ({ item }: CourierTableRowProps) => {
  return (
    <TableRow key={item.id}>
      <TableCell className="font-medium">{item.trackingId}</TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md overflow-hidden flex items-center justify-center bg-white">
            <img
              src={item.courierLogo}
              alt={item.courierName}
              className="h-6 w-6 object-contain"
            />
          </div>
          <span>{item.courierName}</span>
        </div>
      </TableCell>
      <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
      <TableCell>
        <span
          className={`px-2 py-1 rounded-md text-xs font-medium ${
            STATUS_COLORS[item.status]
          }`}
        >
          {getStatusText(item.status)}
        </span>
      </TableCell>
      <TableCell className="text-right">
        ৳ {item.amount.toLocaleString()}
      </TableCell>
      <TableCell>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <ExternalLink className="h-4 w-4" />
        </Button>
      </TableCell>
    </TableRow>
  );
};

export default CourierTableRow;
