// components/RegisterTab.jsx
import { useState, useEffect } from "react";
import { QRCodeCanvas } from 'qrcode.react'; // ✅ named import

export default function RegisterTab() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(saved);
  }, []);

  const register = () => {
    if (!name || !roll) return alert("All fields are required!");
    if (students.find(s => s.roll === roll))
      return alert("Roll number already exists!");

    const newStudent = { name, roll };
    const updated = [...students, newStudent];
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
    setName(""); 
    setRoll("");
  };

  const removeStudent = (roll) => {
    const updated = students.filter(s => s.roll !== roll);
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  return (
    <div className="tab register">
      <h2>Register Student</h2>
      <div className="form">
        <input placeholder="Student Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Roll No" value={roll} onChange={e => setRoll(e.target.value)} />
        <button onClick={register}>Add</button>
      </div>

      <div className="student-list">
        {students.map((s, i) => (
          <div key={i} className="student-card">
            <h4>{s.name} ({s.roll})</h4>
            {/* ✅ Use the named import here */}
            <QRCodeCanvas value={JSON.stringify(s)} size={100} />
            <div className="actions">
              <button onClick={() => navigator.clipboard.writeText(JSON.stringify(s))}>Copy</button>
              <button onClick={() => removeStudent(s.roll)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
