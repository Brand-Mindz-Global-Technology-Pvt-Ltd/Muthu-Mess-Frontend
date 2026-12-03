import React, { useMemo, useState } from "react";
import { Plus, Download, SlidersHorizontal, Eye, Pencil, Trash2 } from "lucide-react";

export function Status({ value }) {
  const key = String(value).toLowerCase();
  let type = "neutral";
  if (["active", "delivered", "published", "healthy", "in stock"].includes(key)) type = "success";
  if (["processing", "pending", "low stock", "draft"].includes(key)) type = "warning";
  if (["inactive", "cancelled", "out of stock"].includes(key)) type = "danger";
  return <span className={`bm-status ${type}`}><i />{value}</span>;
}

export default function ListingPage({ title, columns, rows, addLabel }) {
  const [search, setSearch] = useState("");
  const filteredRows = useMemo(
    () => rows.filter((row) => row.join(" ").toLowerCase().includes(search.toLowerCase())),
    [rows, search]
  );

  return (
    <div className="bm-listing-page">
      <div className="bm-page-heading">
        <div><h2>{title} Management</h2><p>Manage and organize your {title.toLowerCase()} here.</p></div>
        <div className="bm-heading-actions">
          <button className="bm-outline-button" onClick={() => window.alert("Connect export to your data.")}><Download size={16} /> Export</button>
          <button className="bm-primary-button" onClick={() => window.alert(`Connect the ${addLabel} form here.`)}><Plus size={17} /> Add {addLabel}</button>
        </div>
      </div>
      <section className="bm-panel bm-listing-panel">
        <div className="bm-list-toolbar">
          <div><b>All {title}</b><span className="bm-count-pill">{filteredRows.length} records</span></div>
          <div className="bm-list-tools">
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${title.toLowerCase()}...`} aria-label={`Search ${title}`} />
            <button className="bm-outline-button"><SlidersHorizontal size={16} /> Filter</button>
          </div>
        </div>
        <div className="bm-table-scroll">
          <table className="bm-table">
            <thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}<th>Action</th></tr></thead>
            <tbody>
              {filteredRows.length ? filteredRows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => <td key={index}>{index === row.length - 1 && ["Active", "Inactive", "Processing", "Delivered", "Pending", "Cancelled", "Published", "Draft", "Healthy", "Low stock", "Out of stock", "In stock"].includes(cell) ? <Status value={cell} /> : cell}</td>)}
                  <td><div className="bm-row-actions"><button aria-label="View"><Eye size={16} /></button><button aria-label="Edit"><Pencil size={16} /></button><button aria-label="Delete"><Trash2 size={16} /></button></div></td>
                </tr>
              )) : <tr><td colSpan={columns.length + 1} className="bm-empty-state">No matching records found.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="bm-table-footer"><span>Showing {filteredRows.length ? 1 : 0}–{filteredRows.length} of {filteredRows.length} records</span><div><button disabled>Previous</button><button className="current">1</button><button disabled>Next</button></div></div>
      </section>
    </div>
  );
}
