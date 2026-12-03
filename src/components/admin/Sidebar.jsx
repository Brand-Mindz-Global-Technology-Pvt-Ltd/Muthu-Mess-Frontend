import React, { useState } from "react";
import {
  LayoutDashboard, Users, Grid2X2, Package, ShoppingCart, Boxes,
  UserRound, SlidersHorizontal, LogOut, ChevronDown, ChevronRight, X
} from "lucide-react";

const primaryItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Customers", icon: Users },
  { label: "Category", icon: Grid2X2 },
  { label: "Products", icon: Package },
  { label: "Orders", icon: ShoppingCart },
  { label: "Inventory", icon: Boxes },
];

const cmsItems = [
  { label: "Banners" },
  { label: "Pages" },
  { label: "Testimonials" },
];

export default function Sidebar({ activePage, onNavigate }) {
  const [cmsExpanded, setCmsExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (page) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  const isCmsActive = cmsItems.some((item) => item.label === activePage);

  return (
    <>
      <button
        className="bm-mobile-scrim"
        aria-label="Close navigation"
        onClick={() => setMobileOpen(false)}
        hidden={!mobileOpen}
      />
      <aside className={`bm-sidebar ${mobileOpen ? "bm-sidebar-open" : ""}`}>
        <div className="bm-brand-row">
          <span className="bm-brand">MUTHU MESS</span>
          <button className="bm-mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="bm-nav" aria-label="Admin navigation">
          {primaryItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`bm-nav-link ${activePage === label ? "is-active" : ""}`}
              onClick={() => go(label)}
            >
              <Icon size={22} strokeWidth={1.9} />
              <span>{label}</span>
            </button>
          ))}

          <button
            className={`bm-nav-link ${isCmsActive ? "is-active" : ""}`}
            onClick={() => setCmsExpanded((value) => !value)}
            aria-expanded={cmsExpanded}
          >
            <Grid2X2 size={22} strokeWidth={1.9} />
            <span>CMS</span>
            {cmsExpanded ? <ChevronDown className="bm-nav-trailing" size={19} /> : <ChevronRight className="bm-nav-trailing" size={19} />}
          </button>

          {cmsExpanded && (
            <div className="bm-subnav">
              {cmsItems.map((item) => (
                <button
                  key={item.label}
                  className={`bm-subnav-link ${activePage === item.label ? "is-active" : ""}`}
                  onClick={() => go(item.label)}
                >
                  <span className="bm-subnav-dot" />
                  {item.label}
                </button>
              ))}
            </div>
          )}

          <button
            className={`bm-nav-link ${activePage === "Profile" ? "is-active" : ""}`}
            onClick={() => go("Profile")}
          >
            <UserRound size={22} strokeWidth={1.9} />
            <span>Profile</span>
          </button>
          <button
            className={`bm-nav-link ${activePage === "Settings" ? "is-active" : ""}`}
            onClick={() => go("Settings")}
          >
            <SlidersHorizontal size={22} strokeWidth={1.9} />
            <span>Settings</span>
          </button>
        </nav>

        <div className="bm-sidebar-footer">
          <button className="bm-signout" onClick={() => window.alert("Connect this button to your logout function.")}>
            <LogOut size={22} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <button className="bm-mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
        <span />
        <span />
        <span />
      </button>
    </>
  );
}
