
import { Card, CardContent } from "@/components/ui/card";
import { useIsMobile } from "@/hooks/use-mobile";

interface NoticeCardProps {
  message: string;
  className?: string;
}

const NoticeCard = ({ message, className }: NoticeCardProps) => {
  const isMobile = useIsMobile();
  
  return (
    <Card className={className}>
      <CardContent className={`${className || "bg-green-50 text-green-800"} ${isMobile ? 'p-3' : 'p-4'} text-sm sm:text-base`}>
        {message}
      </CardContent>
    </Card>
  );
};

export default NoticeCard;
