import React from "react";
import ListingPage from "./ListingPage";
const rows = [
  ["CAT-001", "Electronics", "24 products", "27 Nov 2026", "Active"],
  ["CAT-002", "Fashion", "18 products", "25 Nov 2026", "Active"],
  ["CAT-003", "Home & Living", "12 products", "22 Nov 2026", "Active"],
  ["CAT-004", "Accessories", "9 products", "18 Nov 2026", "Inactive"],
];
export default function Categories() {
  return <ListingPage title="Categories" addLabel="Category" columns={["Category ID", "Category name", "Products", "Created date", "Status"]} rows={rows} />;
}
