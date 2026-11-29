"use client";

import { useState } from "react";

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const calculate = async () => {
    const params = new URLSearchParams({ a, b, operation });
    const response = await fetch(`/api/lab5/calculator?${params}`);
    const data = await response.json();
    if (!response.ok) {
      setResult(null);
      setError(data.error);
      return;
    }
    setError(null);
    setResult(data.result);
  };

  return (
    <div id="wd-calculator-next-api" className="my-4">
      <h3>Calculator (Next.js Web API)</h3>
      <div className="my-2 flex items-center gap-2">
        <label htmlFor="wd-calculator-a">A:</label>
        <input id="wd-calculator-a" placeholder="A" value={a}
          className="rounded border border-gray-300 px-2 py-1"
          onChange={(e) => setA(e.target.value)} />
      </div>
      <div className="my-2 flex items-center gap-2">
        <label htmlFor="wd-calculator-b">B:</label>
        <input id="wd-calculator-b" placeholder="B" value={b}
          className="rounded border border-gray-300 px-2 py-1"
          onChange={(e) => setB(e.target.value)} />
      </div>
      <div className="my-2 flex items-center gap-2">
        <label htmlFor="wd-calculator-operation">Operation:</label>
        <select id="wd-calculator-operation" value={operation}
          className="rounded border border-gray-300 px-2 py-1"
          onChange={(e) => setOperation(e.target.value)}>
          <option value="add">+</option>
          <option value="subtract">−</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
      </div>
      <button type="button" id="wd-calculator-calculate"
        className="my-2 rounded bg-blue-600 px-6 py-1.5 text-white hover:bg-blue-700 disabled:bg-blue-300"
        disabled={a === "" || b === ""}
        onClick={calculate}>
        Calculate
      </button>
      {result !== null && <p id="wd-calculator-result">Result: {result}</p>}
      {error && (
        <p id="wd-calculator-error" className="rounded bg-red-100 px-3 py-2 text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
