import React, { useState } from "react";
import { Save } from "lucide-react";
export default function Settings() {
  const [storeName, setStoreName] = useState("Brand Mindz");
  const [email, setEmail] = useState("admin@brandmindz.com");
  const [description, setDescription] = useState("");
  return (
    <section className="bm-panel bm-settings-panel">
      <div className="bm-panel-heading"><div><h3>General Settings</h3><p>Manage your store settings and preferences.</p></div></div>
      <div className="bm-form-grid">
        <label>Store name<input value={storeName} onChange={(e) => setStoreName(e.target.value)} /></label>
        <label>Contact email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="bm-full-field">Store description<textarea rows="4" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter store description..." /></label>
      </div>
      <div className="bm-form-footer"><button className="bm-primary-button" onClick={() => window.alert("Connect settings save to your API.")}><Save size={16} /> Save Changes</button></div>
    </section>
  );
}
