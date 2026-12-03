import React from "react";
import ListingPage from "./ListingPage";
const rows = [
  ["INV-201", "Wireless Headphones", "Electronics", "42", "Healthy"],
  ["INV-202", "Classic Wrist Watch", "Accessories", "18", "Healthy"],
  ["INV-203", "Cotton Kurta", "Fashion", "4", "Low stock"],
  ["INV-204", "Table Lamp", "Home & Living", "0", "Out of stock"],
];
export default function Inventory() {
  return <ListingPage title="Inventory" addLabel="Item" columns={["SKU", "Product", "Category", "Quantity", "Stock status"]} rows={rows} />;
}
