import React, { useEffect, useState } from "react";

function CompareView() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchComparison = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/compare");
      const result = await res.json();
      setData(result);
    } catch (err) {
      console.error("Error fetching comparison data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComparison();
  }, []);

  if (loading) return <p>🔄 Loading comparison...</p>;
  if (!data) return <p>❌ Failed to load comparison.</p>;

  return (
    <div style={{ marginTop: "2rem", padding: "1rem", background: "#f9f9f9", borderRadius: "8px" }}>
      <h2>📊 Transaction Comparison Summary</h2>

      <p><strong>Total Bank Transactions:</strong> {data.summary.total_bank}</p>
      <p><strong>Total Ledger Entries:</strong> {data.summary.total_ledger}</p>
      <p><strong>✅ Matched:</strong> {data.summary.matched}</p>
      <p><strong>❌ Unmatched:</strong> {data.summary.unmatched}</p>

      <hr />

      <h3>✅ Matched Transactions</h3>
      <ul>
        {data.matched.map((pair, index) => (
          <li key={index} style={{ marginBottom: "0.5rem" }}>
            <span style={{ color: "green" }}>
              {pair.bank.vendor} – ${pair.bank.amount.toFixed(2)} matched with {pair.ledger.vendor}
            </span>
          </li>
        ))}
      </ul>

      <hr />

      <h3>❌ Unmatched Bank Transactions</h3>
      <ul>
        {data.unmatched.map((txn, index) => (
          <li key={index} style={{ color: "red", marginBottom: "0.5rem" }}>
            {txn.vendor} – ${txn.amount.toFixed(2)} on {new Date(txn.date).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CompareView;
