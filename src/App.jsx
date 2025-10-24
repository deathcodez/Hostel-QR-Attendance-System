// App.jsx
import "./App.css";

import { useState } from "react";
import RegisterTab from "./components/RegisterTab";
import ScannerTab from "./components/ScannerTab";
import RecordsTab from "./components/RecordsTab";

export default function App() {
  const [tab, setTab] = useState("register");

  return (
    <div className="App">
      <h1> Hostel QR Attendance System</h1>

      <nav>
        <button class="mybuttons"  onClick={() => setTab("register")}>Register</button>
        <button class="mybuttons" onClick={() => setTab("scanner")}>Scanner</button>
        <button class="mybuttons" onClick={() => setTab("records")}>Records</button>
      </nav>

      {tab === "register" && <RegisterTab />}
      {tab === "scanner" && <ScannerTab />}
      {tab === "records" && <RecordsTab />}
    </div>
  );
}
