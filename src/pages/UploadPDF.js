// src/UploadPDF.jsx
import React, { useState } from "react";

function UploadPDF() {
  const [message, setMessage] = useState("");
  const [fileName, setFileName] = useState("");

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/upload-pdf/", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setMessage(
        data.vendor && data.amount
          ? `✅ Vendor: ${data.vendor}, Amount: $${data.amount}`
          : data.message || "Upload successful!"
      );
    } catch (err) {
      console.error("Upload error:", err);
      setMessage("❌ Upload failed. Check backend server.");
    }
  };

  return (
    <div style={{ marginTop: "2rem", padding: "1rem" }}>
      <h2>Upload Receipt PDF</h2>
      <input type="file" accept=".pdf" onChange={handleUpload} />
      {fileName && <p>📄 {fileName}</p>}
      {message && <p>{message}</p>}
    </div>
  );
}

export default UploadPDF;
