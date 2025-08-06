
import { useState, useEffect } from "react";
import { CourierData, CourierStat, Report } from "@/types/courier";
import { COURIER_DATA } from "@/data/courierData";

// Sample statistics data based on the provided JSON
const SAMPLE_STATS: Record<string, CourierStat> = {
  pathao: {
    total_parcel: 95,
    success_parcel: 74,
    cancelled_parcel: 21,
    success_ratio: 77.89
  },
  steadfast: {
    total_parcel: 3,
    success_parcel: 1,
    cancelled_parcel: 2,
    success_ratio: 33.33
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
    total_parcel: 2094,
    success_parcel: 1601,
    cancelled_parcel: 493,
    success_ratio: 76.46
  }
};

// Sample reports data
const SAMPLE_REPORTS: Report[] = [
  {
    id: 158532,
    phone: "01777777777",
    name: "Batpar",
    details: "যেসকল নাম্বার দিয়ে বাটপার কাস্টমার সেজে অর্ডার কনফার্ম করে, তাদের নাম্বার সহ এখানে উল্লেখ করে দিবেন,  তাহলে আমরা প্রত্যেকে বার বার সার্চ করে চেক করে নিতে পারব। এতে করে অনেক বাটপার কাস্টমার থেকে বাচা যাবে। ধন্যবাদ steadfast কে এত সুন্দর একটা ফিচার এড করার জন্য। ১ জন বাটপার কাস্টমার পেলেই তার নাম্বার সহ এখানে অভিযোগ করবেন প্লিজ।",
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
    name: "বল",
    details: "এই অপশনটি বন্ধ কর কেউ",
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
    name: "Test",
    details: "01777777777\n\nDoya kore sobai Onar moto batpar der fraud a diye IP block kora diben ..",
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
    name: "ভেঞ্***",
    details: "যে  ভেঞ্*** সারে মিলকে হামকো পাগাল বানা'রাহাহে ******** কি বাচ্চে",
    consignment_id: null,
    image: null,
    user_id: 49122,
    admin_id: null,
    status: 1,
    created_at: "2024-07-03T05:48:38.000000Z",
    updated_at: "2024-07-03T05:48:38.000000Z"
  }
];

export const useSearchResultsData = () => {
  const [data, setData] = useState<CourierData[]>([]);
  const [stats, setStats] = useState<Record<string, CourierStat>>(SAMPLE_STATS);
  const [reports, setReports] = useState<Report[]>(SAMPLE_REPORTS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setData(COURIER_DATA);
      setStats(SAMPLE_STATS);
      setReports(SAMPLE_REPORTS);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return { data, stats, reports, isLoading };
};
