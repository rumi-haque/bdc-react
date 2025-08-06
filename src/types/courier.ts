
export interface CourierData {
  id: string;
  trackingId: string;
  courierName: string;
  courierLogo: string;
  date: string;
  status: "pending" | "delivered" | "returned" | "processing";
  amount: number;
}

export interface CourierStat {
  total_parcel: number;
  success_parcel: number;
  cancelled_parcel: number;
  success_ratio: number;
}

export interface Report {
  id: number;
  phone: string;
  name: string;
  details: string;
  consignment_id: string | null;
  image: string | null;
  user_id: number;
  admin_id: number | null;
  status: number;
  created_at: string;
  updated_at: string;
}

export const STATUS_COLORS = {
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500",
  delivered: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-500",
  returned: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-500",
  processing: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-500",
};

export const getStatusText = (status: string): string => {
  switch (status) {
    case "pending":
      return "অপেক্ষমাণ";
    case "delivered":
      return "বিতরণ করা হয়েছে";
    case "returned":
      return "ফেরত";
    case "processing":
      return "প্রক্রিয়াধীন";
    default:
      return status;
  }
};
