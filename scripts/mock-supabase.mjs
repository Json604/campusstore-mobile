// Tiny local stand-in for the Supabase Data API, used ONLY to demonstrate UI states safely (never run in production).
//   node scripts/mock-supabase.mjs   -> http://localhost:9100  mode "empty": every table read returns [] (an empty catalogue)
//   mode "slow": answers after 8 s (loading state);  mode "error": HTTP 500
import http from "node:http";
const mode = process.argv[2] || "empty";
http.createServer((req, res) => {
  const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Access-Control-Allow-Methods": "GET,OPTIONS" };
  if (req.method === "OPTIONS") { res.writeHead(204, cors); return res.end(); }
  const reply = () => {
    if (mode === "error") { res.writeHead(500, { ...cors, "Content-Type": "application/json" }); return res.end(JSON.stringify({ message: "mock server failure" })); }
    res.writeHead(200, { ...cors, "Content-Type": "application/json" }); res.end("[]");
  };
  console.log(`[mock:${mode}] ${req.method} ${req.url}`);
  mode === "slow" ? setTimeout(reply, 8000) : reply();
}).listen(9100, () => console.log(`mock Supabase (${mode}) on http://localhost:9100`));
