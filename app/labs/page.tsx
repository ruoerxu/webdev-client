import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">Lab 4</Link>
        </li>
        <li>
          <Link href="/labs/lab5">Lab 5</Link>
        </li>
        <li>
          <a
          href="https://github.com/ruoerxu/webdev-client"
          id="wd-github"
          target="_blank"
          rel="noreferrer">
            Ruoer Xu GitHub CS 5610-02
          </a>
        </li>
        <li>
          <a
          href="https://github.com/ruoerxu/webdev-server"
          id="wd-github-server"
          target="_blank"
          rel="noreferrer">
            Ruoer Xu GitHub Node.js Server
          </a>
        </li>
        <li>
          <a
          href="https://webdev-server-udmu.onrender.com"
          id="wd-render-server"
          target="_blank"
          rel="noreferrer">
            Ruoer Xu Render Server
          </a>
        </li>
      </ul>
    </div>
  );
}
