import React, { useState, useEffect } from "react";
import axios from "axios";
import { QRCodeCanvas } from "qrcode.react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function App() {
  const [qr, setQr] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [students, setStudents] = useState([]);
  const [section, setSection] = useState("CSE-A");

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");

  const backend = "http://192.168.1.106:5000"; // 🔴 CHANGE THIS

  const sections = ["CSE-A", "CSE-B", "CSE-C", "CSE-D"];

  const generateQR = () => {
    const id = Date.now().toString();
    setSessionId(id);

    const url = `http://192.168.1.106:3000/student/${id}?section=${section}`;
    setQr(url);
  };

  const fetchAttendance = async () => {
    const res = await axios.get(`${backend}/attendance`);
    const filtered = res.data.filter((s) => s.section === section);
    setStudents(filtered);
  };

  useEffect(() => {
    const interval = setInterval(fetchAttendance, 3000);
    return () => clearInterval(interval);
  }, [section]);

  const markManual = async () => {
    try {
      await axios.post(`${backend}/mark`, {
        name,
        roll,
        sessionId,
        section,
      });

      alert("✅ Attendance marked");
      setName("");
      setRoll("");
      fetchAttendance();
    } catch {
      alert("❌ Error");
    }
  };

  const downloadExcel = () => {
    const ws = XLSX.utils.json_to_sheet(students);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Attendance");

    const blob = new Blob(
      [XLSX.write(wb, { bookType: "xlsx", type: "array" })],
      { type: "application/octet-stream" }
    );

    saveAs(blob, "attendance.xlsx");
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>📊 Teacher Dashboard</h1>

      <p>
        {new Date().toLocaleDateString()} |{" "}
        {new Date().toLocaleTimeString()}
      </p>

      <select value={section} onChange={(e) => setSection(e.target.value)}>
        {sections.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>

      <h3>Present: {students.length}/50</h3>

      <button onClick={generateQR}>Generate QR</button>

      {qr && (
        <>
          <QRCodeCanvas value={qr} size={200} />
          <p>Session ID: {sessionId}</p>
        </>
      )}

      <h2>Manual Attendance</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />
      <input
        placeholder="Roll No"
        value={roll}
        onChange={(e) => setRoll(e.target.value)}
      />
      <br /><br />
      <button onClick={markManual}>Mark Attendance</button>

      <br /><br />
      <button onClick={fetchAttendance}>Show Attendance</button>
      <button onClick={downloadExcel}>Download Excel</button>

      <h2>Attendance List</h2>

      <table border="1" style={{ margin: "auto" }}>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Roll</th>
            <th>Session</th>
            <th>Section</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr><td colSpan="6">No attendance yet</td></tr>
          ) : (
            students.map((s, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{s.name}</td>
                <td>{s.roll}</td>
                <td>{s.sessionId}</td>
                <td>{s.section}</td>
                <td>{s.time}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;