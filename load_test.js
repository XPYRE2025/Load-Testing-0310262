import http from "k6/http";
import { check, sleep } from "k6";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.1/index.js";

// ---------------------------------------------------------------------------
// Test configuration
// ---------------------------------------------------------------------------
export const options = {
  stages: [
    { duration: "15s", target: 10 }, // ramp-up to 10 virtual users
    { duration: "30s", target: 10 }, // steady load for 30 seconds
    { duration: "15s", target: 0 },  // ramp-down to 0
  ],
  thresholds: {
    // 95th-percentile response time must stay below 500 ms
    http_req_duration: ["p(95)<500"],
    // Less than 1 % of requests may fail
    http_req_failed: ["rate<0.01"],
  },
};

const BASE_URL = __ENV.BASE_URL || "http://localhost:5000";

// ---------------------------------------------------------------------------
// Test scenarios
// ---------------------------------------------------------------------------
export default function () {
  // --- Root endpoint ---
  const resIndex = http.get(`${BASE_URL}/`);
  check(resIndex, {
    "GET / status is 200": (r) => r.status === 200,
    "GET / has message field": (r) => JSON.parse(r.body).message !== undefined,
  });

  sleep(0.2);

  // --- Health endpoint ---
  const resHealth = http.get(`${BASE_URL}/health`);
  check(resHealth, {
    "GET /health status is 200": (r) => r.status === 200,
    "GET /health returns healthy": (r) =>
      JSON.parse(r.body).status === "healthy",
  });

  sleep(0.2);

  // --- Data endpoint ---
  const resData = http.get(`${BASE_URL}/api/data`);
  check(resData, {
    "GET /api/data status is 200": (r) => r.status === 200,
    "GET /api/data returns 10 items": (r) =>
      JSON.parse(r.body).count === 10,
  });

  sleep(0.2);

  // --- Compute endpoint ---
  const resCompute = http.get(`${BASE_URL}/api/compute`);
  check(resCompute, {
    "GET /api/compute status is 200": (r) => r.status === 200,
    "GET /api/compute returns result": (r) =>
      JSON.parse(r.body).result !== undefined,
  });

  sleep(0.4);
}

// ---------------------------------------------------------------------------
// Custom summary – write both an HTML report and the default text summary
// ---------------------------------------------------------------------------
export function handleSummary(data) {
  return {
    "k6-report.html": htmlReport(data),
    "k6-summary.json": JSON.stringify(data, null, 2),
    stdout: textSummary(data, { indent: " ", enableColors: true }),
  };
}
