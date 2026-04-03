import React, { useEffect } from "react";
import axios from "axios";

function Scan() {
  const backend = "https://induplicate-althea-squirmingly.ngrok-free.dev";

  useEffect(() => {
    const url = window.location.pathname;
    const sessionId = url.split("/").pop();

    axios.post(`${backend}/mark`, {
      sessionId,
      roll: "23EG105D5"
    })
    .then(() => {
      alert("Attendance Marked ✅");
    })
    .catch(() => {
      alert("Error marking attendance ❌");
    });

  }, []);

  return <h2>Marking Attendance...</h2>;
}

export default Scan;