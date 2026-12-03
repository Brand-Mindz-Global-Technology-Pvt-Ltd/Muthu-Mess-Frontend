import React from "react";
import {
  IndianRupee, ShoppingCart, Users, Package, TrendingUp,
  CalendarDays, ChevronDown, ArrowUpRight, ClipboardList, Grid2X2
} from "lucide-react";
import { dashboardStats, recentOrders } from "../../data/dashboardData";

function Status({ value }) {
  const key = value.toLowerCase();
  const type = ["delivered", "active", "published"].includes(key) ? "success"
    : ["pending", "processing"].includes(key) ? "warning" : "neutral";
  return <span className={`bm-status ${type}`}><i />{value}</span>;
}

export default function Dashboard({ onNavigate }) {
  const icons = [IndianRupee, ShoppingCart, Users, Package];

  return (
    <div className="bm-dashboard">
      <div className="bm-welcome-row">
        <div>
          <h2>Welcome back, Admin!</h2>
          <p>Here’s what’s happening with your store today.</p>
        </div>
        <button className="bm-date-button"><CalendarDays size={17} /> Last 30 days <ChevronDown size={15} /></button>
      </div>

      <div className="bm-stats-grid">
        {dashboardStats.map((stat, index) => {
          const Icon = icons[index];
          return (
            <section className="bm-stat-card" key={stat.label}>
              <div className="bm-stat-top">
                <span>{stat.label}</span>
                <span className={`bm-stat-icon ${stat.tone}`}><Icon size={20} /></span>
              </div>
              <strong>{stat.value}</strong>
              <div className="bm-stat-change"><TrendingUp size={14} /> {stat.change} <span>vs last month</span></div>
            </section>
          );
        })}
      </div>

      <div className="bm-dashboard-grid">
        <section className="bm-panel">
          <div className="bm-panel-heading">
            <div><h3>Sales Overview</h3><p>Revenue performance over time</p></div>
          </div>
          <div className="bm-chart-legend"><span><i className="revenue-dot" /> Revenue</span><span><i className="orders-dot" /> Orders</span></div>
          <div className="bm-chart">
            <div className="bm-y-labels"><span>₹50k</span><span>₹40k</span><span>₹30k</span><span>₹20k</span><span>₹10k</span><span>₹0</span></div>
            <div className="bm-chart-area">
              {[0, 1, 2, 3, 4, 5].map((item) => <div className="bm-chart-gridline" key={item} />)}
              <svg viewBox="0 0 700 220" preserveAspectRatio="none" aria-label="Illustrative sales trend">
                <defs><linearGradient id="bmChartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#3478f6" stopOpacity=".18" /><stop offset="100%" stopColor="#3478f6" stopOpacity="0" /></linearGradient></defs>
                <path d="M0 174 C45 160 55 120 105 137 S170 156 210 105 S280 130 315 92 S370 120 420 76 S490 110 525 55 S590 88 630 39 S675 54 700 20 L700 220 L0 220Z" fill="url(#bmChartFill)" />
                <path d="M0 174 C45 160 55 120 105 137 S170 156 210 105 S280 130 315 92 S370 120 420 76 S490 110 525 55 S590 88 630 39 S675 54 700 20" fill="none" stroke="#3478f6" strokeWidth="3" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="bm-x-labels"><span>1 Nov</span><span>5 Nov</span><span>10 Nov</span><span>15 Nov</span><span>20 Nov</span><span>25 Nov</span><span>30 Nov</span></div>
            </div>
          </div>
        </section>

        <section className="bm-panel">
          <div className="bm-panel-heading"><div><h3>Quick Actions</h3><p>Manage your store faster</p></div></div>
          <div className="bm-quick-actions">
            <button onClick={() => onNavigate("Products")}><span className="bm-quick-icon blue"><Package size={19} /></span><span><b>Add Product</b><small>Create a new product</small></span><span>›</span></button>
            <button onClick={() => onNavigate("Category")}><span className="bm-quick-icon purple"><Grid2X2 size={19} /></span><span><b>Add Category</b><small>Organize your products</small></span><span>›</span></button>
            <button onClick={() => onNavigate("Orders")}><span className="bm-quick-icon orange"><ClipboardList size={19} /></span><span><b>View Orders</b><small>Track customer orders</small></span><span>›</span></button>
            <button onClick={() => onNavigate("Customers")}><span className="bm-quick-icon green"><Users size={19} /></span><span><b>View Customers</b><small>Manage your customers</small></span><span>›</span></button>
          </div>
        </section>
      </div>

      <section className="bm-panel bm-recent-panel">
        <div className="bm-panel-heading">
          <div><h3>Recent Orders</h3><p>Latest customer orders from your store</p></div>
          <button className="bm-text-button" onClick={() => onNavigate("Orders")}>View all <ArrowUpRight size={15} /></button>
        </div>
        <div className="bm-table-scroll">
          <table className="bm-table">
            <thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>{recentOrders.map((order) => <tr key={order.id}><td>{order.id}</td><td>{order.customer}</td><td>{order.date}</td><td>{order.amount}</td><td><Status value={order.status} /></td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
