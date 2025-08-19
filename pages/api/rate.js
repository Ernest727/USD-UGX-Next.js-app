export default async function handler(req, res) {
  try {
    const r = await fetch("https://api.exchangerate.host/latest?base=USD&symbols=UGX", { cache: "no-store" });
    if (!r.ok) return res.status(502).json({ error: "Upstream API error" });
    const json = await r.json();
    const rate = json && json.rates && json.rates.UGX;
    if (!rate) return res.status(500).json({ error: "Rate unavailable" });
    const fetchedAt = new Date().toLocaleString("en-UG", { timeZone: "Africa/Kampala" });
    res.status(200).json({ rate, fetchedAt, provider: "exchangerate.host" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
