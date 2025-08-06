
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";

const CheckCourierForm = () => {
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle the courier check logic
    console.log("Checking courier for:", phoneNumber);
  };

  return (
    <Card className="mb-6">
      <CardHeader className="bg-purple-800 text-white">
        <CardTitle className="font-heading text-lg">কুরিয়ার তথ্য চেক করুন</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <p className="mb-4">
          আপনি বিভিন্ন সাইটে ব্যবহার করছেন, তাই আপনি কি তাদের তুলনায় বিহুল
          ফলাফল পাবেন।
        </p>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="01XXXXXXXXX"
            className="flex-1 px-3 py-2 border rounded"
          />
          <Button type="submit" className="bg-blue-500">
            যাচাই করুন
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default CheckCourierForm;
