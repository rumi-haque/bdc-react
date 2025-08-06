
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation, useNavigate } from "react-router-dom";
import SearchResultsHeader from "@/components/search-results/SearchResultsHeader";
import CourierTable from "@/components/search-results/CourierTable";
import { useSearchResultsData } from "@/hooks/useSearchResultsData";
import CourierStatisticsTable from "@/components/search-results/CourierStatisticsTable";
import CourierStatisticsChart from "@/components/search-results/CourierStatisticsChart";
import NoticeCard from "@/components/search-results/NoticeCard";
import CheckCourierForm from "@/components/search-results/CheckCourierForm";
import ReportsList from "@/components/search-results/ReportsList";
import { useIsMobile } from "@/hooks/use-mobile";

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { data, stats, reports, isLoading } = useSearchResultsData();
  const phoneNumber = location.state?.phoneNumber || "01777777777"; // Default for demo
  const isMobile = useIsMobile();

  const handleBack = () => {
    navigate("/search");
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <SearchResultsHeader onBack={handleBack} />

      <NoticeCard 
        message="বিভিন্ন প্যাকেজে ব্যবহার করার জন্য ধন্যবাদ।"
        className="mb-4 sm:mb-6"
      />

      <CheckCourierForm />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
        <Card>
          <CardHeader className={`bg-purple-800 text-white ${isMobile ? 'p-3 sm:p-4' : 'p-5'}`}>
            <CardTitle className="font-heading text-lg">
              কুরিয়ার হিসাবে
            </CardTitle>
          </CardHeader>
          <CardContent className={isMobile ? 'p-0' : 'p-4'}>
            {isLoading ? (
              <div className="flex justify-center items-center py-8 sm:py-10">
                <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-primary"></div>
              </div>
            ) : (
              <CourierStatisticsTable data={stats} />
            )}
          </CardContent>
        </Card>

        {!isLoading && stats?.summary && (
          <CourierStatisticsChart data={stats.summary} />
        )}
      </div>

      <Card>
        <CardHeader className={isMobile ? 'p-3 sm:p-4' : 'p-5'}>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
              <CardTitle className="font-heading text-lg">
                অনুসন্ধানের ফলাফল
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                ফোন নম্বর: {phoneNumber}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className={isMobile ? 'p-0' : 'p-4'}>
          {isLoading ? (
            <div className="flex justify-center items-center py-8 sm:py-10">
              <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-primary"></div>
            </div>
          ) : data.length === 0 ? (
            <div className="text-center py-8 sm:py-10">
              <p className="text-muted-foreground">কোন তথ্য পাওয়া যায়নি</p>
            </div>
          ) : (
            <CourierTable data={data} />
          )}
        </CardContent>
      </Card>

      {!isLoading && reports.length > 0 && (
        <ReportsList reports={reports} />
      )}

      {/* Advertisement Card */}
      <Card className="mt-4 sm:mt-6 bg-green-50 border-green-200">
        <CardContent className="p-3 sm:p-4">
          <div className="flex justify-center items-center">
            <img 
              src="https://placehold.co/600x150/27ae60/FFFFFF/png?text=Advertisement+Banner" 
              alt="Advertisement" 
              className="max-w-full h-auto rounded-sm"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SearchResults;
