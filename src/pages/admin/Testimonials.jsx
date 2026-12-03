import React from "react";
import ListingPage from "./ListingPage";
const rows = [
  ["TES-01", "Happy customer review", "Homepage", "19 Nov 2026", "Published"],
];
export default function Testimonials() {
  return <ListingPage title="Testimonials" addLabel="Testimonial" columns={["ID", "Testimonial", "Placement", "Updated", "Status"]} rows={rows} />;
}
