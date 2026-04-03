import React, { useEffect } from "react";
import axios from "axios";
import { useParams, useLocation } from "react-router-dom";

function Student() {
  const { sessionId } = useParams();
  const query = new URLSearchParams(useLocation().search);
  const section = query.get("section");

  const backend = "http://192.168.1.106:5000"; // 🔴 CHANGE THIS

  useEffect(() => {
    const markAttendance = async () => {
      const name = prompt("Enter your name");
      const roll = prompt("Enter your roll number");

      try {
        await axios.post(`${backend}/mark`, {
          name,
          roll,
          sessionId,
          section,
        });

        alert("✅ Attendance marked");
      } catch {
        alert("❌ Error marking attendance");
      }
    };

    if (sessionId) markAttendance();
  }, [sessionId]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Student Page</h1>
      <p>Session ID: {sessionId}</p>
      <p>Marking attendance...</p>
    </div>
  );
}

export default Student;