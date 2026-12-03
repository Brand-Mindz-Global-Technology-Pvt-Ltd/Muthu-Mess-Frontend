import React from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AdminLayout({ activePage, onNavigate, children }) {
  return (
    <div className="bm-app">
      <Sidebar activePage={activePage} onNavigate={onNavigate} />
      <main className="bm-main">
        <Topbar title={activePage} />
        <div className="bm-content">
          <div className="bm-breadcrumb">
            <span aria-hidden="true">⌂</span>
            <span className="bm-breadcrumb-separator">›</span>
            <span>{activePage}</span>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
