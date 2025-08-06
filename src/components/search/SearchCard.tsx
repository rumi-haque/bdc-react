
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SearchForm from "./SearchForm";

interface SearchCardProps {
  phoneNumber: string;
  setPhoneNumber: (value: string) => void;
  searchType: string;
  setSearchType: (value: string) => void;
  handleSearch: (e: React.FormEvent) => void;
  isSearching: boolean;
}

const SearchCard = ({
  phoneNumber,
  setPhoneNumber,
  searchType,
  setSearchType,
  handleSearch,
  isSearching
}: SearchCardProps) => {
  return (
    <Card className="border-2 border-primary/10">
      <CardHeader className="bg-primary text-primary-foreground rounded-t-xl space-y-1">
        <CardTitle className="font-heading">Track Courier Orders</CardTitle>
        <p className="text-sm font-normal opacity-90">
          Check customer order history and success rate using their phone number
        </p>
      </CardHeader>
      
      <CardContent className="pt-6">
        <SearchForm
          phoneNumber={phoneNumber}
          setPhoneNumber={setPhoneNumber}
          searchType={searchType}
          setSearchType={setSearchType}
          handleSearch={handleSearch}
          isSearching={isSearching}
        />
      </CardContent>
    </Card>
  );
};

export default SearchCard;
