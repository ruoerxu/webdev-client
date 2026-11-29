"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function PathParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  const linkClass =
    "inline-block rounded bg-blue-600 px-3 py-1 text-white no-underline hover:bg-blue-700";
  return (
    <div id="wd-path-parameters" className="my-4">
      <h3>Path Parameters</h3>
      <div className="my-2 flex gap-2">
        <input
          id="wd-path-parameter-a"
          className="rounded border px-2 py-1"
          type="number"
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
        <input
          id="wd-path-parameter-b"
          className="rounded border px-2 py-1"
          type="number"
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <a id="wd-path-parameter-add" className={linkClass}
          href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}>
          Add {a} + {b}
        </a>
        <a id="wd-path-parameter-subtract" className={linkClass}
          href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}>
          Subtract {a} - {b}
        </a>
        <a id="wd-path-parameter-multiply" className={linkClass}
          href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}>
          Multiply {a} × {b}
        </a>
        <a id="wd-path-parameter-divide" className={linkClass}
          href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}>
          Divide {a} ÷ {b}
        </a>
      </div>
    </div>
  );
}
