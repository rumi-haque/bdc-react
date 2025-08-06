
import { CourierData } from "../types/courier";

export const COURIER_DATA: CourierData[] = [
  {
    id: "1",
    trackingId: "BD123456789",
    courierName: "Pathao",
    courierLogo: "https://pathao.com/wp-content/uploads/2018/12/Pathao-Logo.png",
    date: "2023-05-19",
    status: "delivered",
    amount: 450,
  },
  {
    id: "2",
    trackingId: "BD987654321",
    courierName: "eCourier",
    courierLogo: "https://play-lh.googleusercontent.com/n9g7xC5rSxPVBcgHOhRLCeQXFj-ZqzJGRkFEwJlGLkmdzRxJbPsJLFxKGYxgGEJYvg=w240-h480-rw",
    date: "2023-05-18",
    status: "processing",
    amount: 350,
  },
  {
    id: "3",
    trackingId: "BD456789123",
    courierName: "RedX",
    courierLogo: "https://www.redx.com.bd/images/redx-logo.svg",
    date: "2023-05-17",
    status: "pending",
    amount: 550,
  },
  {
    id: "4",
    trackingId: "BD789123456",
    courierName: "Paperfly",
    courierLogo: "https://paperfly.com.bd/public/images/homepage/logo-with-text.svg",
    date: "2023-05-15",
    status: "returned",
    amount: 400,
  },
];
