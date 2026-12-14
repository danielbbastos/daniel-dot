"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

export default function CaseIndex({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const ids = items.map((item) => item.id).join(" ");

  useEffect(() => {
    const sections = ids.split(" ").map((id) => document.getElementById(id));
    let frame = 0;

    const update = () => {
      frame = 0;
      // a section becomes current once its top passes 30% down the viewport
      const line = window.innerHeight * 0.3;
      let current = 0;
      sections.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      // the last section is too short to reach the line, so the page bottom selects it
      const { scrollHeight } = document.documentElement;
      if (window.innerHeight + window.scrollY >= scrollHeight - 2) current = sections.length - 1;
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ids]);

  return (
    <nav className="case-index" aria-label="On this page">
      <p className="case-index-title">On this page</p>
      <ol>
        {items.map(({ id, label }, i) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={i === active ? "active" : undefined}
              aria-current={i === active ? "location" : undefined}
            >
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
