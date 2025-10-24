// components/RecordsTab.jsx
import "./RegisterTab.css";
import "./RecordsTab.css"

import { useEffect, useState } from "react";

export default function RecordsTab() {
  const [records, setRecords] = useState([]);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    setRecords(JSON.parse(localStorage.getItem("records")) || []);
    setStudents(JSON.parse(localStorage.getItem("students")) || []);
  }, []);

  const today = new Date().toLocaleDateString();
  const todayRecords = records.filter(r => r.timestamp.includes(today));

  const uniqueStudents = new Set(records.map(r => r.roll)).size;

  const deleteRecord = (index) => {
    const updated = records.filter((_, i) => i !== index);
    setRecords(updated);
    localStorage.setItem("records", JSON.stringify(updated));
  };

  return (
    <div className="tab records">
      <h2>Records Dashboard</h2>

      <div className="stats-grid">
        <div className="card">📊 Total Scans: {records.length}</div>
        <div className="card">🧑 Unique Students: {uniqueStudents}</div>
        <div className="card">🎓 Registered: {students.length}</div>
        <div className="card">📅 Today’s Scans: {todayRecords.length}</div>
      </div>

      <h3>Attendance Records</h3>
      <table>
        <thead>
          <tr>
            <th>#</th><th>Name</th><th>Roll</th><th>Timestamp</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{r.name}</td>
              <td>{r.roll}</td>
              <td>{r.timestamp}</td>
              <td><button onClick={() => deleteRecord(i)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
