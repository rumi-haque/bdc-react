
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, ArrowRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const SearchBox = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber || phoneNumber.length < 10) {
      toast.error("Please enter a valid phone number");
      return;
    }
    
    setIsLoading(true);
    
    // Navigate to search page with the phone number
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`Searching for ${phoneNumber}`);
      navigate("/search", { state: { phoneNumber, autoSearch: true } });
    }, 500);
  };

  return (
    <Card className="mb-6 border-2 border-primary/10">
      <CardHeader className="bg-primary text-primary-foreground rounded-t-xl space-y-1">
        <CardTitle className="font-heading">Quick Search</CardTitle>
        <p className="text-sm font-normal opacity-90">
          Search your courier orders status and information
        </p>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSearch} className="flex flex-col gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium block" htmlFor="phone">
              Customer Phone Number
            </label>
            <div className="flex gap-2 flex-col sm:flex-row">
              <div className="relative flex-1">
                <Input
                  id="phone"
                  type="text"
                  placeholder="Enter phone number (01XXXXXXXXX)"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="pl-10"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
              </div>
              <Button 
                type="submit" 
                className="shrink-0 font-medium gap-2" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    Search
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
          <div className="bg-accent/50 p-3 rounded-md text-sm text-accent-foreground/80">
            <p>
              Search customer order history to check courier orders status
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default SearchBox;
