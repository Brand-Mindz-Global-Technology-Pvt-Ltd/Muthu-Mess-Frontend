import React, { useState } from "react";
import { Search, Languages, ChevronDown } from "lucide-react";

export default function Topbar({ title }) {
  const [search, setSearch] = useState("");

  return (
    <header className="bm-topbar">
      <h1 className="bm-topbar-title">{title}</h1>

      <label className="bm-search">
        <span className="bm-search-icon"><Search size={19} /></span>
        <input
          type="search"
          placeholder="Search here..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search"
        />
      </label>

      <div className="bm-topbar-actions">
        <button className="bm-language" type="button" onClick={() => window.alert("Language selection can be connected here.")}>
          <span className="bm-language-icon"><Languages size={19} /></span>
          <span>Eng (US)</span>
        </button>
        <button className="bm-admin-profile" type="button">
          <img src="https://i.pravatar.cc/80?img=12" alt="Admin profile" />
          <span>Admin</span>
          <ChevronDown size={16} />
        </button>
      </div>
    </header>
  );
}
