
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CourierData } from "@/types/courier";
import CourierTableRow from "./CourierTableRow";
import { useIsMobile } from "@/hooks/use-mobile";
import CourierCardMobile from "./CourierCardMobile";

interface CourierTableProps {
  data: CourierData[];
}

const CourierTable = ({ data }: CourierTableProps) => {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="space-y-4">
        {data.map((item) => (
          <CourierCardMobile key={item.id} item={item} />
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ট্র্যাকিং আইডি</TableHead>
            <TableHead>কুরিয়ার</TableHead>
            <TableHead>তারিখ</TableHead>
            <TableHead>অবস্থা</TableHead>
            <TableHead className="text-right">পরিমাণ</TableHead>
            <TableHead className="w-[100px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <CourierTableRow key={item.id} item={item} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default CourierTable;
