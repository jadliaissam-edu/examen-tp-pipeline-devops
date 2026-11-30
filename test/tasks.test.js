import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";

import { completeTask, createTask, listTasks, resetTasks, validateTask } from "../src/tasks.js";

describe("tasks", () => {
  beforeEach(resetTasks);

  it("creates a task with the default priority", () => {
    const task = createTask({ title: "Write tests" });

    assert.deepEqual(task, { id: 1, title: "Write tests", priority: "medium", done: false });
  });

  it("rejects a task without title", () => {
    assert.equal(validateTask({}), "title is required");
  });

  it("rejects an unknown priority", () => {
    assert.match(validateTask({ title: "Deploy", priority: "urgent" }), /priority/);
  });

  it("lists pending tasks before completed ones", () => {
    createTask({ title: "A" });
    createTask({ title: "B" });
    completeTask(1);

    assert.deepEqual(listTasks().map((t) => t.title), ["B", "A"]);
  });
});
