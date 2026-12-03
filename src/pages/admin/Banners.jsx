import React from "react";
import ListingPage from "./ListingPage";
const rows = [
  ["BAN-01", "Winter Collection", "Homepage hero", "27 Nov 2026", "Published"],
  ["BAN-02", "Festive Offers", "Homepage strip", "25 Nov 2026", "Draft"],
];
export default function Banners() {
  return <ListingPage title="Banners" addLabel="Banner" columns={["Banner ID", "Banner title", "Placement", "Updated", "Status"]} rows={rows} />;
}
