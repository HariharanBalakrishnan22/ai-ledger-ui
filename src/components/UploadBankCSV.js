import React, { useState } from "react";

function UploadBankCSV() {
  const [message, setMessage] = useState("");
  const [fileName, setFileName] = useState("");

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/upload-bank-csv/", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setMessage(data.message || "Upload successful!");
    } catch (err) {
      console.error("Upload error:", err);
      setMessage("❌ Upload failed. Check backend server.");
    }
  };

  return (
    <div style={{ marginTop: "2rem", padding: "1rem" }}>
      <h2>Upload Bank Statement CSV</h2>
      <input type="file" accept=".csv" onChange={handleUpload} />
      {fileName && <p>📄 {fileName}</p>}
      {message && <p>{message}</p>}
    </div>
  );
}

export default UploadBankCSV;
