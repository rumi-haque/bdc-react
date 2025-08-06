
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { CourierData, STATUS_COLORS, getStatusText } from "@/types/courier";

interface CourierCardMobileProps {
  item: CourierData;
}

const CourierCardMobile = ({ item }: CourierCardMobileProps) => {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md overflow-hidden flex items-center justify-center bg-white">
              <img
                src={item.courierLogo}
                alt={item.courierName}
                className="h-5 w-5 object-contain"
              />
            </div>
            <span className="font-medium">{item.courierName}</span>
          </div>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
            <ExternalLink className="h-3.5 w-3.5" />
          </Button>
        </div>
        
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-muted-foreground">ট্র্যাকিং আইডি</p>
            <p className="font-medium">{item.trackingId}</p>
          </div>
          <div>
            <p className="text-muted-foreground">পরিমাণ</p>
            <p className="font-medium">৳ {item.amount.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-muted-foreground">তারিখ</p>
            <p>{new Date(item.date).toLocaleDateString()}</p>
          </div>
          <div>
            <p className="text-muted-foreground">অবস্থা</p>
            <span
              className={`inline-block px-2 py-0.5 rounded-md text-xs font-medium ${
                STATUS_COLORS[item.status]
              }`}
            >
              {getStatusText(item.status)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CourierCardMobile;
