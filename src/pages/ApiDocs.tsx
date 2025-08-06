
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Copy, FileCode, Key, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const ApiDocs = () => {
  const [apiKey, setApiKey] = useState("k_aBc123XyZ456_LmNoPqR7890stUvWx");
  const [copied, setCopied] = useState(false);
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    toast.success("API key copied to clipboard");
  };
  
  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);
  
  const regenerateKey = () => {
    // This would connect to a backend API to regenerate the key
    const newKey = "k_" + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    setApiKey(newKey);
    toast.success("API key regenerated successfully");
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">API Documentation</h1>
          <p className="text-muted-foreground">
            Access our Courier Order Ratio Checker data programmatically
          </p>
        </div>
        <div className="flex items-center gap-2">
          <FileCode className="h-8 w-8 text-primary" />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5 text-primary" />
            API Key Management
          </CardTitle>
          <CardDescription>
            Your secret API key for authenticating with our services
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-muted p-4 rounded-md flex items-center justify-between">
            <code className="text-sm font-mono text-primary font-semibold">
              {apiKey}
            </code>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex gap-1"
                onClick={copyToClipboard}
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied" : "Copy"}
              </Button>
              
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" size="sm" className="flex gap-1">
                    <RefreshCw className="h-4 w-4" />
                    Regenerate
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Regenerating your API key will invalidate your current key. Any applications or services using this key will need to be updated.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={regenerateKey}>Continue</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Keep your API key secure. Do not share it publicly or expose it in client-side code.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>API Reference</CardTitle>
          <CardDescription>
            Documentation for using our Courier Order API
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="search" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="search">Search API</TabsTrigger>
              <TabsTrigger value="statistics">Statistics API</TabsTrigger>
              <TabsTrigger value="tracking">Tracking API</TabsTrigger>
            </TabsList>
            <TabsContent value="search" className="py-4 space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Search by Phone Number</h3>
                <div className="rounded-md bg-muted p-4">
                  <p className="text-sm font-semibold">GET /api/v1/search</p>
                  <p className="text-xs text-muted-foreground mt-1">Endpoint to search for courier orders by customer phone number</p>
                </div>

                <h4 className="text-md font-medium mt-6">Request Parameters</h4>
                <div className="border rounded-md">
                  <table className="w-full text-sm">
                    <thead className="bg-muted">
                      <tr>
                        <th className="px-4 py-2 text-left font-medium">Parameter</th>
                        <th className="px-4 py-2 text-left font-medium">Type</th>
                        <th className="px-4 py-2 text-left font-medium">Description</th>
                        <th className="px-4 py-2 text-left font-medium">Required</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr>
                        <td className="px-4 py-2 font-mono">phone</td>
                        <td className="px-4 py-2">string</td>
                        <td className="px-4 py-2">Customer phone number (format: 01XXXXXXXXX)</td>
                        <td className="px-4 py-2">Yes</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2 font-mono">from_date</td>
                        <td className="px-4 py-2">string</td>
                        <td className="px-4 py-2">Start date in YYYY-MM-DD format</td>
                        <td className="px-4 py-2">No</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2 font-mono">to_date</td>
                        <td className="px-4 py-2">string</td>
                        <td className="px-4 py-2">End date in YYYY-MM-DD format</td>
                        <td className="px-4 py-2">No</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h4 className="text-md font-medium mt-6">Sample Code</h4>
                <div className="rounded-md bg-muted p-4">
                  <pre className="text-sm font-mono">
{`// JavaScript (Node.js)
const axios = require('axios');

const fetchOrderData = async (phone) => {
  try {
    const response = await axios.get('https://api.courier-order-ratio.com/v1/search', {
      headers: {
        'Authorization': 'Bearer YOUR_API_KEY'
      },
      params: {
        phone: phone
      }
    });
    
    console.log(response.data);
  } catch (error) {
    console.error('Error:', error.response.data);
  }
};

fetchOrderData('01712345678');`}
                  </pre>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="statistics" className="py-4 space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Get Customer Statistics</h3>
                <div className="rounded-md bg-muted p-4">
                  <p className="text-sm font-semibold">GET /api/v1/statistics</p>
                  <p className="text-xs text-muted-foreground mt-1">Endpoint to retrieve statistics for a customer</p>
                </div>
                
                <h4 className="text-md font-medium mt-6">Request Parameters</h4>
                <div className="border rounded-md">
                  <table className="w-full text-sm">
                    <thead className="bg-muted">
                      <tr>
                        <th className="px-4 py-2 text-left font-medium">Parameter</th>
                        <th className="px-4 py-2 text-left font-medium">Type</th>
                        <th className="px-4 py-2 text-left font-medium">Description</th>
                        <th className="px-4 py-2 text-left font-medium">Required</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr>
                        <td className="px-4 py-2 font-mono">phone</td>
                        <td className="px-4 py-2">string</td>
                        <td className="px-4 py-2">Customer phone number</td>
                        <td className="px-4 py-2">Yes</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2 font-mono">period</td>
                        <td className="px-4 py-2">string</td>
                        <td className="px-4 py-2">Period for stats: 'week', 'month', 'year'</td>
                        <td className="px-4 py-2">No</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="tracking" className="py-4 space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Track Order Status</h3>
                <div className="rounded-md bg-muted p-4">
                  <p className="text-sm font-semibold">GET /api/v1/track</p>
                  <p className="text-xs text-muted-foreground mt-1">Endpoint to track a specific order by tracking ID</p>
                </div>
                
                <h4 className="text-md font-medium mt-6">Request Parameters</h4>
                <div className="border rounded-md">
                  <table className="w-full text-sm">
                    <thead className="bg-muted">
                      <tr>
                        <th className="px-4 py-2 text-left font-medium">Parameter</th>
                        <th className="px-4 py-2 text-left font-medium">Type</th>
                        <th className="px-4 py-2 text-left font-medium">Description</th>
                        <th className="px-4 py-2 text-left font-medium">Required</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr>
                        <td className="px-4 py-2 font-mono">tracking_id</td>
                        <td className="px-4 py-2">string</td>
                        <td className="px-4 py-2">Tracking ID of the order</td>
                        <td className="px-4 py-2">Yes</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter>
          <p className="text-sm text-muted-foreground">
            Need help with the API? Contact our support team at support@courier-order-ratio.com
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ApiDocs;
