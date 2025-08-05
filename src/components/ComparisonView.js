import React, { useState } from "react";

function ComparisonView() {
  const [pdfFile, setPdfFile] = useState(null);
  const [csvFile, setCsvFile] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleCompare = async () => {
    if (!pdfFile || !csvFile) {
      setError("Please upload both PDF and CSV files.");
      setResult(null);
      return;
    }

    const formData = new FormData();
    formData.append("pdf", pdfFile); // ✅ match FastAPI argument
    formData.append("csv_file", csvFile); // ✅ match FastAPI argument

    try {
      const response = await fetch("http://127.0.0.1:8000/compare", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to fetch comparisons");
      }

      const data = await response.json();
      setResult(data);
      setError(null);
    } catch (err) {
      console.error("Error fetching comparisons:", err);
      setError("Something went wrong during comparison.");
    }
  };

  const handlePdfChange = (e) => {
    setPdfFile(e.target.files[0]);
  };

  const handleCsvChange = (e) => {
    setCsvFile(e.target.files[0]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="text-2xl font-bold mb-4">📊 Compare Bank & Ledger</h1>

      <div className="mb-4 space-y-2">
        <input type="file" accept="application/pdf" onChange={handlePdfChange} />
        <input type="file" accept=".csv" onChange={handleCsvChange} />
      </div>

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
        onClick={handleCompare}
      >
        Compare
      </button>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {result && (
        <div className="space-y-6 w-full max-w-4xl">
          {/* Matched Transactions */}
          <div>
            <h2 className="text-lg font-semibold">✅ Matched</h2>
            <table className="w-full table-auto border border-collapse border-gray-300">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border p-2">Bank Vendor</th>
                  <th className="border p-2">Amount</th>
                  <th className="border p-2">Bank Date</th>
                  <th className="border p-2">Ledger Vendor</th>
                  <th className="border p-2">Ledger Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {result.matched.map((pair, index) => (
                  <tr key={index}>
                    <td className="border p-2">{pair.bank.vendor}</td>
                    <td className="border p-2">${pair.bank.amount}</td>
                    <td className="border p-2">{pair.bank.date}</td>
                    <td className="border p-2">{pair.ledger.vendor}</td>
                    <td className="border p-2">{pair.ledger.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Unmatched Transactions */}
          <div>
            <h2 className="text-lg font-semibold">📘 Only in Bank</h2>
            <table className="w-full table-auto border border-collapse border-gray-300">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border p-2">Vendor</th>
                  <th className="border p-2">Amount</th>
                  <th className="border p-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {result.unmatched.map((txn, index) => (
                  <tr key={index}>
                    <td className="border p-2">{txn.vendor}</td>
                    <td className="border p-2">${txn.amount}</td>
                    <td className="border p-2">{txn.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Only in Ledger */}
          <div>
            <h2 className="text-lg font-semibold">📗 Only in Ledger</h2>
            <table className="w-full table-auto border border-collapse border-gray-300">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border p-2">Vendor</th>
                  <th className="border p-2">Amount</th>
                  <th className="border p-2">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {result.only_in_ledger.map((txn, index) => (
                  <tr key={index}>
                    <td className="border p-2">{txn.vendor}</td>
                    <td className="border p-2">${txn.amount}</td>
                    <td className="border p-2">{txn.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default ComparisonView;