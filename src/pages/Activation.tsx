
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Facebook, MessageCircle, Check, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ActivationStatus {
  daysLeft: number | null;
  status: "inactive" | "active" | "expired";
  plan: string | null;
}

const Activation = () => {
  const [activationStatus, setActivationStatus] = useState<ActivationStatus>({
    daysLeft: null,
    status: "inactive",
    plan: null,
  });
  const [isActivating, setIsActivating] = useState(false);

  const handleActivate = () => {
    setIsActivating(true);

    // Simulate activation
    setTimeout(() => {
      setIsActivating(false);
      setActivationStatus({
        daysLeft: 30,
        status: "active",
        plan: "বিজনেস",
      });
      toast.success("অ্যাক্টিভেশন সফল হয়েছে!");
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold font-heading">অ্যাকাউন্ট অ্যাক্টিভেশন</h1>
      
      <Card className="border-2 border-primary/10">
        <CardHeader>
          <CardTitle className="font-heading">অ্যাক্টিভেশন স্ট্যাটাস</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-secondary/50 rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">স্ট্যাটাস</div>
              <div className="flex items-center">
                {activationStatus.status === "active" ? (
                  <div className="flex items-center text-green-600 dark:text-green-400">
                    <Check className="w-4 h-4 mr-1" />
                    <span className="font-medium">অ্যাক্টিভ</span>
                  </div>
                ) : activationStatus.status === "expired" ? (
                  <div className="flex items-center text-amber-600 dark:text-amber-400">
                    <X className="w-4 h-4 mr-1" />
                    <span className="font-medium">মেয়াদ শেষ</span>
                  </div>
                ) : (
                  <div className="flex items-center text-red-600 dark:text-red-400">
                    <X className="w-4 h-4 mr-1" />
                    <span className="font-medium">অ্যাক্টিভ নয়</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="p-4 bg-secondary/50 rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">প্ল্যান</div>
              <div className="font-medium">
                {activationStatus.plan || "কোন প্ল্যান নেই"}
              </div>
            </div>
            
            <div className="p-4 bg-secondary/50 rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">মেয়াদ</div>
              <div className="font-medium">
                {activationStatus.daysLeft 
                  ? `${activationStatus.daysLeft} দিন বাকি`
                  : "কোন মেয়াদ নেই"}
              </div>
            </div>
          </div>
          
          <div className="bg-accent/50 p-4 rounded-lg">
            <h3 className="font-medium text-lg mb-2">অ্যাক্টিভেশন নির্দেশনা</h3>
            <p className="text-sm mb-4">
              আপনার অ্যাকাউন্ট অ্যাক্টিভেট করার জন্য, দয়া করে নিম্নে প্রদত্ত পদ্ধতি অনুসরণ করুন:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>আমাদের ফেসবুক পেজে মেসেজ পাঠান</li>
              <li>আপনার রেজিস্টার্ড ইমেইল/ফোন উল্লেখ করুন</li>
              <li>আপনার পছন্দের প্ল্যান উল্লেখ করুন</li>
              <li>পেমেন্ট নির্দেশনা অনুসরণ করুন</li>
            </ul>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-3">
          <Button 
            className="w-full sm:w-auto gap-2 font-medium" 
            onClick={handleActivate}
            disabled={isActivating || activationStatus.status === "active"}
          >
            {isActivating ? "অ্যাক্টিভেট করা হচ্ছে..." : "অ্যাক্টিভেট করুন"}
          </Button>
          
          <Button variant="outline" className="w-full sm:w-auto gap-2 font-medium">
            <MessageCircle className="h-4 w-4" />
            সাপোর্টের সাথে যোগাযোগ করুন
          </Button>
          
          <Button variant="outline" className="w-full sm:w-auto gap-2 bg-blue-600 text-white hover:bg-blue-700 hover:text-white">
            <Facebook className="h-4 w-4" />
            ফেসবুকে মেসেজ দিন
          </Button>
        </CardFooter>
      </Card>
      
      <div className="text-center text-sm text-muted-foreground mt-8">
        <p>
          যেকোন সমস্যায় আমাদের সাপোর্ট টিমের সাথে যোগাযোগ করুন: support@courierratio.com
        </p>
      </div>
    </div>
  );
};

export default Activation;
