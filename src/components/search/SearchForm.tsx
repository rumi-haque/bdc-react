
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useIsMobile } from "@/hooks/use-mobile";

interface SearchFormProps {
  phoneNumber: string;
  setPhoneNumber: (value: string) => void;
  searchType: string;
  setSearchType: (value: string) => void;
  handleSearch: (e: React.FormEvent) => void;
  isSearching: boolean;
}

const SearchForm = ({
  phoneNumber,
  setPhoneNumber,
  searchType,
  setSearchType,
  handleSearch,
  isSearching
}: SearchFormProps) => {
  const isMobile = useIsMobile();

  return (
    <Tabs defaultValue={searchType} onValueChange={setSearchType} className="w-full">
      <TabsList className="grid w-full grid-cols-2 mb-6">
        <TabsTrigger value="free">Free Search</TabsTrigger>
        <TabsTrigger value="paid">Premium Search</TabsTrigger>
      </TabsList>
      
      <TabsContent value="free">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium block" htmlFor="phone-free">
              Customer Phone Number
            </label>
            <div className="flex gap-2 flex-col sm:flex-row">
              <div className="relative flex-1">
                <Input
                  id="phone-free"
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
            <p>
              <strong>Free Search:</strong> You can only view basic order information.
            </p>
          </div>
        </form>
      </TabsContent>
      
      <TabsContent value="paid">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium block" htmlFor="phone-paid">
              Customer Phone Number
            </label>
            <div className="flex gap-2 flex-col sm:flex-row">
              <div className="relative flex-1">
                <Input
                  id="phone-paid"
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
                className="shrink-0 font-medium gap-2 bg-purple-700 hover:bg-purple-800" 
                disabled={isSearching}
              >
                {isSearching ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Searching...</span>
                  </>
                ) : (
                  <>
                    <span>Premium Search</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
          <div className="bg-purple-50 border border-purple-100 p-3 rounded-md text-sm text-purple-800">
            <p>
              <strong>Premium Search:</strong> Access detailed courier information, fraud reports, and download options.
            </p>
          </div>
        </form>
      </TabsContent>
    </Tabs>
  );
};

export default SearchForm;
