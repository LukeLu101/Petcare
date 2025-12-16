const API_BASE = "http://localhost:3000/api"; // change to your server URL/port if different

async function request(path, method = "GET", token = null, body = null) {
  const url = `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;
  const headers = { "Accept": "application/json" };

  if (method !== "GET" && method !== "HEAD") {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const options = {
    method,
    headers,
  };

  if (body != null) {
    options.body = JSON.stringify(body);
  }

  try {
    const res = await fetch(url, options);
    const contentType = res.headers.get("content-type") || "";
    let parsed = null;
    if (contentType.includes("application/json")) {
      parsed = await res.json();
    } else {
      parsed = await res.text();
    }
    return { status: res.status, body: parsed };
  } catch (err) {
    // network error
    console.error("request error:", err);
    throw err;
  }
}

export default request;