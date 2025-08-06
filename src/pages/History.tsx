
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Calendar, Search, Filter, Eye, Download, BarChart3, Clock, TrendingUp, AlertTriangle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface SearchRecord {
  id: number;
  phoneNumber: string;
  searchDate: string;
  totalReports: number;
  riskLevel: "low" | "medium" | "high";
  successRate: number;
  totalOrders: number;
  successfulOrders: number;
  cancelledOrders: number;
}

const MOCK_HISTORY: SearchRecord[] = [
  {
    id: 1,
    phoneNumber: "01777777777",
    searchDate: "2024-01-15T10:30:00",
    totalReports: 4,
    riskLevel: "high",
    successRate: 76.42,
    totalOrders: 2095,
    successfulOrders: 1601,
    cancelledOrders: 494
  },
  {
    id: 2,
    phoneNumber: "01888888888",
    searchDate: "2024-01-14T15:45:00",
    totalReports: 1,
    riskLevel: "low",
    successRate: 85.23,
    totalOrders: 1200,
    successfulOrders: 1023,
    cancelledOrders: 177
  },
  {
    id: 3,
    phoneNumber: "01999999999",
    searchDate: "2024-01-13T09:15:00",
    totalReports: 2,
    riskLevel: "medium",
    successRate: 67.89,
    totalOrders: 850,
    successfulOrders: 577,
    cancelledOrders: 273
  },
  {
    id: 4,
    phoneNumber: "01666666666",
    searchDate: "2024-01-12T14:20:00",
    totalReports: 0,
    riskLevel: "low",
    successRate: 92.15,
    totalOrders: 456,
    successfulOrders: 420,
    cancelledOrders: 36
  },
  {
    id: 5,
    phoneNumber: "01555555555",
    searchDate: "2024-01-11T11:10:00",
    totalReports: 3,
    riskLevel: "high",
    successRate: 45.67,
    totalOrders: 234,
    successfulOrders: 107,
    cancelledOrders: 127
  }
];

const History = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [riskFilter, setRiskFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("date");
  const navigate = useNavigate();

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

  // Calculate stats
  const totalSearches = MOCK_HISTORY.length;
  const thisMonth = MOCK_HISTORY.filter(record => {
    const recordDate = new Date(record.searchDate);
    const now = new Date();
    return recordDate.getMonth() === now.getMonth() && recordDate.getFullYear() === now.getFullYear();
  }).length;

  const today = MOCK_HISTORY.filter(record => {
    const recordDate = new Date(record.searchDate);
    const now = new Date();
    return recordDate.toDateString() === now.toDateString();
  }).length;

  const avgSuccessRate = MOCK_HISTORY.reduce((sum, record) => sum + record.successRate, 0) / MOCK_HISTORY.length;
  const highRiskCount = MOCK_HISTORY.filter(record => record.riskLevel === "high").length;

  const getRiskBadge = (riskLevel: string) => {
    switch (riskLevel) {
      case "high":
        return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" />High Risk</Badge>;
      case "medium":
        return <Badge variant="secondary">Medium Risk</Badge>;
      case "low":
        return <Badge variant="outline" className="text-green-600 border-green-600">Low Risk</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const handleView = (phoneNumber: string) => {
    navigate("/search", { 
      state: { phoneNumber, autoSearch: true }
    });
  };

  const handleDownload = (record: SearchRecord) => {
    // Create a simple report data structure and download as JSON
    const reportData = {
      phoneNumber: record.phoneNumber,
      searchDate: record.searchDate,
      summary: {
        totalOrders: record.totalOrders,
        successfulOrders: record.successfulOrders,
        cancelledOrders: record.cancelledOrders,
        successRate: record.successRate,
        riskLevel: record.riskLevel,
        totalReports: record.totalReports
      },
      generatedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { 
      type: 'application/json' 
    });
    
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `search-history-${record.phoneNumber}-${new Date().getTime()}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    toast.success("Search history downloaded successfully!");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Search History</h1>
        <p className="text-muted-foreground">View and manage your previous searches</p>
      </div>

      {/* Enhanced Search Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Searches</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSearches}</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{thisMonth}</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{today}</div>
            <p className="text-xs text-muted-foreground">+2 from yesterday</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgSuccessRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">+5.4% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Risk Numbers</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{highRiskCount}</div>
            <p className="text-xs text-muted-foreground">{((highRiskCount / totalSearches) * 100).toFixed(1)}% of searches</p>
          </CardContent>
        </Card>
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

      {/* Enhanced History Table */}
      <Card>
        <CardHeader>
          <CardTitle>Search Records ({filteredHistory.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Phone Number</TableHead>
                  <TableHead>Search Date</TableHead>
                  <TableHead>Total Orders</TableHead>
                  <TableHead>Success Rate</TableHead>
                  <TableHead>Reports</TableHead>
                  <TableHead>Risk Level</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredHistory.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      <p className="text-muted-foreground">No search records found</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredHistory.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">{record.phoneNumber}</TableCell>
                      <TableCell>{new Date(record.searchDate).toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">{record.totalOrders}</div>
                          <div className="text-xs text-green-600">✓ {record.successfulOrders}</div>
                          <div className="text-xs text-red-600">✗ {record.cancelledOrders}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={`text-sm font-medium ${record.successRate > 80 ? 'text-green-600' : record.successRate > 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                            {record.successRate.toFixed(1)}%
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={record.totalReports > 0 ? "destructive" : "outline"}>
                          {record.totalReports}
                        </Badge>
                      </TableCell>
                      <TableCell>{getRiskBadge(record.riskLevel)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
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
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default History;
