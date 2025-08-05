import React, { useState } from "react";

export default function AILedgerUploadPage() {
  const [pdfFile, setPdfFile] = useState(null);
  const [csvFile, setCsvFile] = useState(null);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  const handlePdfChange = (e) => {
    setPdfFile(e.target.files[0]);
  };

  const handleCsvChange = (e) => {
    setCsvFile(e.target.files[0]);
  };

  const handleCompare = async () => {
    if (!pdfFile || !csvFile) {
      setError("Please upload both files.");
      return;
    }

    const formData = new FormData();
    formData.append("pdf", pdfFile);
    formData.append("csv_file", csvFile);

    try {
      const res = await fetch("http://127.0.0.1:8000/compare", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setResults(data);
      setError("");
    } catch (err) {
      setError("Error comparing files.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-black text-white px-4 py-10">
      <h1 className="text-5xl font-extrabold mb-10 text-center">
        🚀 Minerva - Ledger Project
      </h1>

      <div className="flex flex-col md:flex-row justify-center items-center gap-16 mb-6">
        <div className="flex flex-col items-center">
          <label className="text-3xl font-bold mb-4">📄 Upload Receipt (PDF):</label>
          <input type="file" accept=".pdf" onChange={handlePdfChange} className="mb-4" />
          {pdfFile && <p className="text-green-300 text-md">{pdfFile.name}</p>}
        </div>
        <div className="flex flex-col items-center">
          <label className="text-3xl font-bold mb-4">📂 Upload Bank Statement (CSV):</label>
          <input type="file" accept=".csv" onChange={handleCsvChange} className="mb-4" />
          {csvFile && <p className="text-green-300 text-md">{csvFile.name}</p>}
        </div>
      </div>

      <button
        onClick={handleCompare}
        className="bg-blue-700 px-12 py-3 rounded text-white hover:bg-blue-800 transition mb-10"
      >
        🔍 Compare
      </button>

      {error && <p className="text-red-500 mb-6">{error}</p>}

      {results && (
        <div className="w-full max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-center mb-6">📊 Comparison Results</h2>

          <RenderTable title="✅ Matched Transactions" data={results.matched} type="matched" />
          <RenderTable title="📌 Ledger Only Transactions" data={results.only_in_ledger} type="ledger" />
          <RenderTable title="🏦 Bank Transactions (Matched rows highlighted)" data={results.all_bank} type="bank" />
        </div>
      )}
    </div>
  );
}

function RenderTable({ title, data, type }) {
  if (!data || data.length === 0) {
    return (
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-400">No transactions found.</p>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <table className="min-w-full bg-gray-900 text-white rounded shadow">
        <thead className="bg-gray-700">
          <tr>
            <th className="px-4 py-2 border">Vendor</th>
            <th className="px-4 py-2 border">Date</th>
            <th className="px-4 py-2 border">Amount</th>
            {(type === "matched" || type === "bank") && (
              <th className="px-4 py-2 border">Description</th>
            )}
          </tr>
        </thead>
        <tbody>
          {data.map((txn, idx) => {
            let rowClass = "";
            if (type === "bank" && txn.matched) rowClass = "bg-green-700";
            return (
              <tr key={idx} className={rowClass}>
                <td className="px-4 py-2 border">{txn.vendor || txn.ledger?.vendor}</td>
                <td className="px-4 py-2 border">{txn.date || txn.ledger?.date}</td>
                <td className="px-4 py-2 border">${txn.amount || txn.ledger?.amount}</td>
                {(type === "matched" || type === "bank") && (
                  <td className="px-4 py-2 border">
                    {txn.description || txn.bank?.description || ""}
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
