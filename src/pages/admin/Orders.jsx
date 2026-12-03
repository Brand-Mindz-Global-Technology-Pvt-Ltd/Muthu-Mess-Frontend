import React from "react";
import ListingPage from "./ListingPage";
const rows = [
  ["ORD-5001", "Arun Kumar", "₹4,998", "27 Nov 2026", "Processing"],
  ["ORD-5002", "Priya S", "₹1,899", "26 Nov 2026", "Delivered"],
  ["ORD-5003", "Karthik R", "₹1,299", "26 Nov 2026", "Pending"],
  ["ORD-5004", "Meena Devi", "₹999", "25 Nov 2026", "Cancelled"],
];
export default function Orders() {
  return <ListingPage title="Orders" addLabel="Order" columns={["Order ID", "Customer", "Total", "Order date", "Status"]} rows={rows} />;
}
