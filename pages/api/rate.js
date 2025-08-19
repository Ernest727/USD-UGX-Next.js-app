// pages/api/rate.js
export default async function handler(req, res) {
  try {
    // Reliable free source that includes UGX
    const r = await fetch("https://open.er-api.com/v6/latest/USD", { cache: "no-store" });
    if (!r.ok) return res.status(502).json({ error: "Upstream API error" });

    const json = await r.json();
    const rate = json?.rates?.UGX; // 1 USD → UGX
    if (typeof rate !== "number") return res.status(500).json({ error: "Rate unavailable" });

    const fetchedAt = new Date().toLocaleString("en-UG", { timeZone: "Africa/Kampala" });
    res.status(200).json({ rate, fetchedAt, provider: "open.er-api.com" });
  } catch (e) {
    res.status(500).json({ error: e.message || "Unknown error" });
  }
}

