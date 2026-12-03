import React from "react";
import ListingPage from "./ListingPage";
const rows = [
  ["PRD-1001", "Wireless Headphones", "Electronics", "₹2,499", "In stock"],
  ["PRD-1002", "Classic Wrist Watch", "Accessories", "₹1,899", "In stock"],
  ["PRD-1003", "Cotton Kurta", "Fashion", "₹1,299", "Low stock"],
  ["PRD-1004", "Table Lamp", "Home & Living", "₹999", "Out of stock"],
];
export default function Products() {
  return <ListingPage title="Products" addLabel="Product" columns={["Product ID", "Product name", "Category", "Price", "Stock status"]} rows={rows} />;
}
