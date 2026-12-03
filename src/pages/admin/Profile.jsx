import React, { useState } from "react";
import { Save } from "lucide-react";
export default function Profile() {
  const [name, setName] = useState("Admin");
  const [email, setEmail] = useState("admin@brandmindz.com");
  const [phone, setPhone] = useState("");
  return (
    <section className="bm-panel bm-settings-panel">
      <div className="bm-panel-heading"><div><h3>Profile Details</h3><p>Update your administrator information.</p></div></div>
      <div className="bm-form-grid">
        <label>Full name<input value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>Phone number<input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Enter phone number" /></label>
      </div>
      <div className="bm-form-footer"><button className="bm-primary-button" onClick={() => window.alert("Connect profile save to your API.")}><Save size={16} /> Save Changes</button></div>
    </section>
  );
}
