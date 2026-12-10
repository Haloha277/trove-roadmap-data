export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    ok: true,
    service: "trove-roadmap",
    status: "healthy",
    timestamp: new Date().toISOString()
  });
}
