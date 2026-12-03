import React from "react";
import ListingPage from "./ListingPage";
const rows = [
  ["PAG-01", "About Us", "Static page", "24 Nov 2026", "Published"],
  ["PAG-02", "Privacy Policy", "Legal page", "20 Nov 2026", "Published"],
];
export default function CMSPages() {
  return <ListingPage title="Pages" addLabel="Page" columns={["Page ID", "Page title", "Type", "Updated", "Status"]} rows={rows} />;
}
