import { useEffect, useState } from "react";

export default function Home() {
  const [rate, setRate] = useState(null);
  const [updated, setUpdated] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRate = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/rate");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch rate");
      setRate(data.rate);
      setUpdated(data.fetchedAt);
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRate();
    const t = setInterval(fetchRate, 60000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ fontFamily: "Inter, Arial, sans-serif", minHeight: "100vh", display: "grid", placeItems: "center", padding: 24 }}>
      <div style={{ maxWidth: 720, width: "100%", textAlign: "center" }}>
        <h1 style={{ fontSize: 36, marginBottom: 8 }}>💱 USD ⇄ UGX — Live Rate</h1>
        <p style={{ fontSize: 14, opacity: 0.7, marginBottom: 24 }}>Source: exchangerate.host (mid-market). Refreshes every 60s.</p>
        <div style={{ padding: 20, border: "1px solid #e5e7eb", borderRadius: 16, boxShadow: "0 8px 24px rgba(0,0,0,0.06)", marginBottom: 16 }}>
          {loading ? (
            <div style={{ fontSize: 20 }}>Loading...</div>
          ) : error ? (
            <div style={{ color: "red" }}>Error: {error}</div>
          ) : (
            <>
              <div style={{ fontSize: 14, opacity: 0.7, marginBottom: 6 }}>1 USD ≈</div>
              <div style={{ fontSize: 40, fontWeight: 800, marginBottom: 6 }}>{rate.toLocaleString("en-UG", { maximumFractionDigits: 2 })} UGX</div>
              <div style={{ fontSize: 14, opacity: 0.7 }}>Updated: {updated}</div>
            </>
          )}
        </div>
        {!loading && rate && (
          <div style={{ fontSize: 12, opacity: 0.6 }}>Inverse: 1 UGX ≈ {(1 / rate).toFixed(6)} USD</div>
        )}
      </div>
    </div>
  );
}
