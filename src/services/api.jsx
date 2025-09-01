const API_BASE = "http://localhost:5000"; // change to your backend

export async function shortenUrl(longUrl, shortcode, validity) {
  const response = await fetch(`${API_BASE}/shorten`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ longUrl, shortcode, validity }),
  });
  return response.json();
}

export async function getStats() {
  const response = await fetch(`${API_BASE}/stats`);
  return response.json();
}
