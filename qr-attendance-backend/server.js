const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let attendance = [];

// ✅ MARK ATTENDANCE
app.post("/mark", (req, res) => {
  console.log("Incoming data:", req.body); // DEBUG

  const { name, roll, sessionId, section } = req.body;

  if (!name || !roll) {
    return res.status(400).json({ message: "Missing data" });
  }

  const entry = {
    name,
    roll,
    sessionId,
    section,
    time: new Date().toLocaleTimeString(),
  };

  attendance.push(entry);

  console.log("Saved:", entry);

  res.json({ message: "Attendance marked" });
});

// ✅ GET ATTENDANCE
app.get("/attendance", (req, res) => {
  res.json(attendance);
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});