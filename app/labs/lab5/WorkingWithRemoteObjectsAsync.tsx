"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsynchronously() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [assignment, setAssignment] = useState<any>({});
  const fetchAssignment = async () => {
    setAssignment(await client.fetchAssignment());
  };
  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title));
  };
  useEffect(() => { fetchAssignment(); }, []);

  return (
    <div id="wd-asynchronous-objects" className="my-4">
      <h3>Working with Objects Asynchronously</h3>
      <h4>Assignment</h4>
      <div className="my-2 flex max-w-xl flex-col gap-2">
        <input
          className="rounded border border-gray-300 px-2 py-1"
          value={assignment.title ?? ""}
          onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
        <textarea
          className="rounded border border-gray-300 px-2 py-1"
          rows={3}
          value={assignment.description ?? ""}
          onChange={(e) => setAssignment({ ...assignment, description: e.target.value })} />
        <input type="date"
          className="w-fit rounded border border-gray-300 px-2 py-1"
          value={assignment.due ?? ""}
          onChange={(e) => setAssignment({ ...assignment, due: e.target.value })} />
        <label className="flex items-center gap-2">
          <input type="checkbox"
            checked={assignment.completed ?? false}
            onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })} />
          Completed
        </label>
        <div>
          <button type="button"
            className="rounded bg-blue-600 px-3 py-1.5 text-white hover:bg-blue-700"
            onClick={updateTitle}>
            Update Title
          </button>
        </div>
      </div>
      <pre className="text-sm">
        {JSON.stringify(assignment, null, 2)}
      </pre>
    </div>
  );
}
