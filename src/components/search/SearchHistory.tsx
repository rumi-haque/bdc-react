
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Search, Filter, Eye, Download } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SearchHistoryProps {
  onBack: () => void;
}

interface SearchRecord {
  id: number;
  phoneNumber: string;
  searchDate: string;
  totalReports: number;
  riskLevel: "low" | "medium" | "high";
  successRate: number;
}

const MOCK_HISTORY: SearchRecord[] = [
  {
    id: 1,
    phoneNumber: "01777777777",
    searchDate: "2024-01-15T10:30:00",
    totalReports: 4,
    riskLevel: "high",
    successRate: 76.42
  },
  {
    id: 2,
    phoneNumber: "01888888888",
    searchDate: "2024-01-14T15:45:00",
    totalReports: 1,
    riskLevel: "low",
    successRate: 85.23
  },
  {
    id: 3,
    phoneNumber: "01999999999",
    searchDate: "2024-01-13T09:15:00",
    totalReports: 2,
    riskLevel: "medium",
    successRate: 67.89
  },
  {
    id: 4,
    phoneNumber: "01666666666",
    searchDate: "2024-01-12T14:20:00",
    totalReports: 0,
    riskLevel: "low",
    successRate: 92.15
  },
  {
    id: 5,
    phoneNumber: "01555555555",
    searchDate: "2024-01-11T11:10:00",
    totalReports: 3,
    riskLevel: "high",
    successRate: 45.67
  }
];

const SearchHistory = ({ onBack }: SearchHistoryProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [riskFilter, setRiskFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("date");

  const filteredHistory = MOCK_HISTORY.filter(record => {
    const matchesSearch = record.phoneNumber.includes(searchTerm);
    const matchesRisk = riskFilter === "all" || record.riskLevel === riskFilter;
    return matchesSearch && matchesRisk;
  }).sort((a, b) => {
    if (sortBy === "date") {
      return new Date(b.searchDate).getTime() - new Date(a.searchDate).getTime();
    } else if (sortBy === "risk") {
      const riskOrder = { high: 3, medium: 2, low: 1 };
      return riskOrder[b.riskLevel] - riskOrder[a.riskLevel];
    }
    return 0;
  });

  const getRiskBadge = (riskLevel: string) => {
    switch (riskLevel) {
      case "high":
        return <Badge variant="destructive">High Risk</Badge>;
      case "medium":
        return <Badge variant="secondary">Medium Risk</Badge>;
      case "low":
        return <Badge variant="outline" className="text-green-600 border-green-600">Low Risk</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const handleView = (phoneNumber: string) => {
    // Implement view functionality
    console.log("Viewing details for:", phoneNumber);
  };

  const handleDownload = (record: SearchRecord) => {
    // Implement download functionality
    console.log("Downloading record:", record.id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Search History</h1>
          <p className="text-muted-foreground">View and manage your previous searches</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by phone number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={riskFilter} onValueChange={setRiskFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Risk Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risks</SelectItem>
                <SelectItem value="high">High Risk</SelectItem>
                <SelectItem value="medium">Medium Risk</SelectItem>
                <SelectItem value="low">Low Risk</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Date</SelectItem>
                <SelectItem value="risk">Risk Level</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* History List */}
      <Card>
        <CardHeader>
          <CardTitle>Search Records ({filteredHistory.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredHistory.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No search records found</p>
              </div>
            ) : (
              filteredHistory.map((record) => (
                <div
                  key={record.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-medium">{record.phoneNumber}</h3>
                      {getRiskBadge(record.riskLevel)}
                    </div>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <div>Searched: {new Date(record.searchDate).toLocaleString()}</div>
                      <div className="flex gap-4">
                        <span>Reports: {record.totalReports}</span>
                        <span>Success Rate: {record.successRate.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3 sm:mt-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleView(record.phoneNumber)}
                      className="gap-1"
                    >
                      <Eye className="h-4 w-4" />
                      View
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownload(record)}
                      className="gap-1"
                    >
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SearchHistory;
