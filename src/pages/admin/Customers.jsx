import React from "react";
import ListingPage from "./ListingPage";
const rows = [
  ["CUS-1024", "Arun Kumar", "arun.k@email.com", "+91 98765 43210", "Active"],
  ["CUS-1023", "Priya S", "priya.s@email.com", "+91 98765 43211", "Active"],
  ["CUS-1022", "Karthik R", "karthik.r@email.com", "+91 98765 43212", "Inactive"],
  ["CUS-1021", "Meena Devi", "meena.d@email.com", "+91 98765 43213", "Active"],
];
export default function Customers() {
  return <ListingPage title="Customers" addLabel="Customer" columns={["Customer ID", "Customer name", "Email", "Phone", "Status"]} rows={rows} />;
}
