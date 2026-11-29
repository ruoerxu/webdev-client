"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function QueryParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  const linkClass =
    "inline-block rounded bg-blue-600 px-3 py-1 text-white no-underline hover:bg-blue-700";
  return (
    <div id="wd-query-parameters" className="my-4">
      <h3>Query Parameters</h3>
      <div className="my-2 flex gap-2">
        <input
          id="wd-query-parameter-a"
          className="rounded border px-2 py-1"
          type="number"
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
        <input
          id="wd-query-parameter-b"
          className="rounded border px-2 py-1"
          type="number"
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <a id="wd-query-parameter-add" className={linkClass}
          href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}>
          Add {a} + {b}
        </a>
        <a id="wd-query-parameter-subtract" className={linkClass}
          href={`${HTTP_SERVER}/lab5/calculator?operation=subtract&a=${a}&b=${b}`}>
          Subtract {a} - {b}
        </a>
        <a id="wd-query-parameter-multiply" className={linkClass}
          href={`${HTTP_SERVER}/lab5/calculator?operation=multiply&a=${a}&b=${b}`}>
          Multiply {a} × {b}
        </a>
        <a id="wd-query-parameter-divide" className={linkClass}
          href={`${HTTP_SERVER}/lab5/calculator?operation=divide&a=${a}&b=${b}`}>
          Divide {a} ÷ {b}
        </a>
      </div>
    </div>
  );
}
