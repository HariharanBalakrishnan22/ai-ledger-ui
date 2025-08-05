import React, { useEffect, useState } from "react";

function ComparisonTable({ title, data, type }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="mb-8 w-full max-w-4xl bg-white rounded-lg shadow p-4">
      <h2 className="text-xl font-bold mb-4 text-center">{title}</h2>
      <table className="min-w-full border border-gray-200">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 border">Vendor</th>
            <th className="px-4 py-2 border">Amount</th>
            <th className="px-4 py-2 border">Date / Timestamp</th>
            {type === "matched" && <th className="px-4 py-2 border">Source</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((item, idx) => {
            if (type === "matched") {
              return (
                <tr key={idx}>
                  <td className="px-4 py-2 border">{item.ledger.vendor}</td>
                  <td className="px-4 py-2 border">${item.ledger.amount.toFixed(2)}</td>
                  <td className="px-4 py-2 border">{item.ledger.timestamp}</td>
                  <td className="px-4 py-2 border">Matched</td>
                </tr>
              );
            } else {
              return (
                <tr key={idx}>
                  <td className="px-4 py-2 border">{item.vendor}</td>
                  <td className="px-4 py-2 border">${item.amount.toFixed(2)}</td>
                  <td className="px-4 py-2 border">{item.date || item.timestamp}</td>
                </tr>
              );
            }
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function CompareResultsPage() {
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/compare", {
      method: "POST",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Comparison failed. Make sure files were uploaded.");
        return res.json();
      })
      .then((data) => setResults(data))
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100 text-red-500 text-lg">
        ⚠️ {error}
      </div>
    );
  }

  if (!results) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100 text-lg">
        ⏳ Loading comparison results...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">Comparison Results</h1>

      <ComparisonTable title="✅ Matched Transactions" data={results.matched} type="matched" />
      <ComparisonTable title="📘 Unmatched (Only in Bank)" data={results.unmatched} type="unmatched" />
      <ComparisonTable title="📗 Only in Ledger" data={results.ledger_only} type="ledger" />
    </div>
  );
}
