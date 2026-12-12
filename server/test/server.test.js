const { test, after, before } = require("node:test");
const assert = require("node:assert");
const app = require("../app");

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://localhost:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
});

test("GET /api/health returns API status", async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  const data = await response.json();

  assert.strictEqual(response.status, 200);
  assert.strictEqual(data.success, true);
});

test("GET application with invalid ID returns 400", async () => {
  const response = await fetch(`${baseUrl}/api/applications/invalid-id`);
  const data = await response.json();

  assert.strictEqual(response.status, 400);
  assert.strictEqual(data.message, "Invalid application ID");
});
