const API_BASE_URL = location.port === "5500"
  ? `http://${location.hostname}:3000/api`
  : "/api";

export async function api(url, method = "GET", body = null) {
  const options = { method, headers: { "Content-Type": "application/json" } };
  if (body) options.body = JSON.stringify(body);

  const response = await fetch(API_BASE_URL + url, options);
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error("The API returned a webpage instead of JSON. Make sure the backend is running on port 3000.");
  }

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}
