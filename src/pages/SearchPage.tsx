
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Search, ArrowRight, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CourierStat, Report } from "@/types/courier";
import { useLocation, useNavigate } from "react-router-dom";
import SearchResults from "@/components/search/SearchResults";

const SearchPage = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  // Search result states
  const [stats, setStats] = useState<Record<string, CourierStat>>({});
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Auto-search if coming from dashboard
  useEffect(() => {
    if (location.state?.phoneNumber && location.state?.autoSearch) {
      setPhoneNumber(location.state.phoneNumber);
      handleAutoSearch(location.state.phoneNumber);
    }
  }, [location.state]);

  const handleAutoSearch = (phone: string) => {
    setIsSearching(true);
    setHasSearched(true);
    setIsLoading(true);
    
    setTimeout(() => {
      fetchSearchResults(phone);
      setIsSearching(false);
      setIsLoading(false);
      toast.success(`Search completed for number ${phone}`);
    }, 1500);
  };

  // Handle search submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!phoneNumber || phoneNumber.length < 10) {
      toast.error("Please enter a valid phone number");
      return;
    }
    
    setIsSearching(true);
    setHasSearched(true);
    setIsLoading(true);
    
    // Simulate API call with the provided data structure
    setTimeout(() => {
      fetchSearchResults(phoneNumber);
      setIsSearching(false);
      setIsLoading(false);
      toast.success(`Search completed for number ${phoneNumber}`);
    }, 1500);
  };

  // Simulate fetching search results with provided data structure
  const fetchSearchResults = (phone: string) => {
    const SAMPLE_STATS: Record<string, CourierStat> = {
      pathao: {
        total_parcel: 96,
        success_parcel: 74,
        cancelled_parcel: 22,
        success_ratio: 77.08
      },
      steadfast: {
        total_parcel: 3,
        success_parcel: 1,
        cancelled_parcel: 2,
        success_ratio: 33.33
      },
      parceldex: {
        total_parcel: 0,
        success_parcel: 0,
        cancelled_parcel: 0,
        success_ratio: 0
      },
      redx: {
        total_parcel: 1989,
        success_parcel: 1522,
        cancelled_parcel: 467,
        success_ratio: 76.52
      },
      paperfly: {
        total_parcel: 7,
        success_parcel: 4,
        cancelled_parcel: 3,
        success_ratio: 57.14
      },
      summary: {
        total_parcel: 2095,
        success_parcel: 1601,
        cancelled_parcel: 494,
        success_ratio: 76.42
      }
    };

    const SAMPLE_REPORTS: Report[] = [
      {
        id: 158532,
        phone: "01777777777",
        name: "Fraud Report",
        details: "This customer has been reported for fraudulent activities. Multiple reports received from different merchants. Please be cautious when processing orders from this number.",
        consignment_id: null,
        image: null,
        user_id: 1007042,
        admin_id: null,
        status: 1,
        created_at: "2023-11-26T19:57:08.000000Z",
        updated_at: "2023-11-26T19:57:08.000000Z"
      },
      {
        id: 246925,
        phone: "01777777777",
        name: "Order Cancellation",
        details: "Customer frequently cancels orders after confirmation. High cancellation rate observed.",
        consignment_id: null,
        image: null,
        user_id: 1033695,
        admin_id: null,
        status: 1,
        created_at: "2024-05-06T10:16:55.000000Z",
        updated_at: "2024-05-06T10:16:55.000000Z"
      },
      {
        id: 273834,
        phone: "01777777777",
        name: "Suspicious Activity",
        details: "Multiple failed delivery attempts. Customer behavior seems fraudulent based on courier feedback.",
        consignment_id: null,
        image: null,
        user_id: 212276,
        admin_id: null,
        status: 1,
        created_at: "2024-06-09T04:23:17.000000Z",
        updated_at: "2024-06-09T04:23:17.000000Z"
      },
      {
        id: 286215,
        phone: "01777777777",
        name: "Payment Issues",
        details: "Customer has history of payment related issues and order cancellations.",
        consignment_id: null,
        image: null,
        user_id: 49122,
        admin_id: null,
        status: 1,
        created_at: "2024-07-03T05:48:38.000000Z",
        updated_at: "2024-07-03T05:48:38.000000Z"
      }
    ];

    setStats(SAMPLE_STATS);
    setReports(SAMPLE_REPORTS);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold font-heading">Courier Search</h1>
        <Button
          variant="outline"
          onClick={() => navigate("/history")}
          className="gap-2"
        >
          View History
        </Button>
      </div>
      
      {/* Search Form */}
      <Card className="border-2 border-primary/10 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-t-xl">
          <CardTitle className="font-heading">Search Customer Information</CardTitle>
          <p className="text-sm font-normal opacity-90">
            Enter phone number to check customer order history and reports
          </p>
        </CardHeader>
        
        <CardContent className="pt-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="space-y-2">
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
                  disabled={isSearching}
                >
                  {isSearching ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Searching...</span>
                    </>
                  ) : (
                    <>
                      <span>Search</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </div>
            <div className="bg-accent/50 p-3 rounded-md text-sm text-accent-foreground/80">
              <p>Search customer order history, success rates, and fraud reports from all major courier services.</p>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Search Results */}
      {hasSearched && (
        <>
          {isLoading ? (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <Skeleton className="h-6 w-48" />
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="p-4 rounded-md border">
                        <Skeleton className="h-4 w-16 mb-2" />
                        <Skeleton className="h-8 w-12" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <SearchResults 
              phoneNumber={phoneNumber}
              stats={stats}
              reports={reports}
            />
          )}
        </>
      )}
    </div>
  );
};

export default SearchPage;
