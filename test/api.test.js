import assert from "node:assert/strict";
import { after, before, beforeEach, describe, it } from "node:test";

import { app } from "../src/app.js";
import { resetTasks } from "../src/tasks.js";

describe("API", () => {
  let server;
  let url;

  before(() => {
    server = app.listen(0);
    url = `http://127.0.0.1:${server.address().port}`;
  });
  after(() => server.close());
  beforeEach(resetTasks);

  it("GET /health returns ok", async () => {
    const res = await fetch(`${url}/health`);

    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { status: "ok" });
  });

  it("POST /tasks creates a task", async () => {
    const res = await fetch(`${url}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Write the pipeline", priority: "high" }),
    });

    assert.equal(res.status, 201);
    assert.equal((await res.json()).title, "Write the pipeline");
  });
});
