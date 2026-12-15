"use client";

import { useEffect, useState, type CSSProperties } from "react";
import styles from "./HeroArt.module.css";

// ----- програма, яку «виконуємо» -----
// кожен рядок: масив шматочків [текст, клас підсвітки]
type Piece = [string, ("kw" | "fn" | "num")?];

const code: Piece[][] = [
  [["n = "], ["int", "fn"], ["("], ["input", "fn"], ["())"]],
  [["s = "], ["0", "num"]],
  [
    ["for", "kw"],
    [" i "],
    ["in", "kw"],
    [" "],
    ["range", "fn"],
    ["("],
    ["1", "num"],
    [", n + "],
    ["1", "num"],
    ["):"],
  ],
  [["    s += i"]],
  [["print", "fn"], ["(s)"]],
];

// ----- покрокове виконання для n = 4 -----
type Step = { line: number; n?: number; i?: number; s?: number; out?: number };

function buildTrace(n: number): Step[] {
  const trace: Step[] = [{ line: 0, n }];
  let s = 0;
  trace.push({ line: 1, n, s });
  for (let i = 1; i <= n; i++) {
    trace.push({ line: 2, n, i, s });
    s += i;
    trace.push({ line: 3, n, i, s });
  }
  trace.push({ line: 4, n, i: n, s, out: s });
  return trace;
}

const trace = buildTrace(4);
const TYPING_MS = 2600; // поки «друкується» код
const STEP_MS = 850; // один крок виконання
const HOLD_MS = 3500; // пауза на результаті

export default function HeroArt() {
  // -1 = програма ще не запущена
  const [step, setStep] = useState(-1);

  useEffect(() => {
    // якщо в системі вимкнені анімації: одразу показуємо результат
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setStep(trace.length - 1), 0);
      return () => clearTimeout(t);
    }

    let current = -1;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      current = current + 1 < trace.length ? current + 1 : -1;
      setStep(current);
      const last = current === trace.length - 1;
      timer = setTimeout(tick, last ? HOLD_MS : current === -1 ? 900 : STEP_MS);
    };
    timer = setTimeout(tick, TYPING_MS);
    return () => clearTimeout(timer);
  }, []);

  const cur = step >= 0 ? trace[step] : undefined;
  const done = cur?.out !== undefined;

  return (
    <div className={styles.scene} aria-hidden="true">
      {/* фон: м'яке світло і дві «орбіти» */}
      <div className={styles.glow} />
      <div className={`${styles.orbit} ${styles.orbitA}`} />
      <div className={`${styles.orbit} ${styles.orbitB}`} />

      {/* ----- вікно з кодом ----- */}
      <div className={styles.window}>
        <div className={styles.bar}>
          <span className={styles.dots}>
            <i />
            <i />
            <i />
          </span>
          <span>sum.py</span>
          <span className={done ? styles.statusDone : styles.status}>
            {cur ? (done ? "✓ готово" : "● виконується") : "○ очікує"}
          </span>
        </div>

        <div className={styles.code}>
          {code.map((pieces, idx) => {
            const chars = pieces.reduce((sum, [t]) => sum + t.length, 0);
            return (
              <div
                key={idx}
                className={`${styles.line} ${cur?.line === idx ? styles.active : ""}`}
              >
                <span className={styles.ln}>{idx + 1}</span>
                <span
                  className={styles.typed}
                  style={
                    {
                      "--d": `${0.3 + idx * 0.42}s`,
                      "--n": chars,
                    } as CSSProperties
                  }
                >
                  {pieces.map(([text, kind], j) => (
                    <span key={j} className={kind ? styles[kind] : undefined}>
                      {text}
                    </span>
                  ))}
                </span>
              </div>
            );
          })}
          <div className={styles.line}>
            <span className={styles.ln}>6</span>
            <span className={styles.cursor} />
          </div>
        </div>

        <div className={styles.footer}>
          <span>▶ вивід:</span>
          <b key={String(cur?.out)} className={styles.pop}>
            {cur?.out ?? "…"}
          </b>
        </div>
      </div>

      {/* ----- картка зі змінними ----- */}
      <div className={`${styles.card} ${styles.cardVars}`}>
        <p className={styles.cardTitle}>Змінні</p>
        <div className={styles.vars}>
          {(["n", "i", "s"] as const).map((name) => {
            const value = cur?.[name];
            return (
              <span key={name} className={styles.var}>
                {name} ={" "}
                <b key={String(value)} className={styles.pop}>
                  {value ?? "—"}
                </b>
              </span>
            );
          })}
        </div>
      </div>

      {/* ----- картка з номером кроку ----- */}
      <div className={`${styles.card} ${styles.cardStep}`}>
        <span className={styles.stepIcon}>◇</span>
        <div>
          <p className={styles.cardTitle}>Крок алгоритму</p>
          <p className={styles.stepText}>
            {cur ? `${step + 1} з ${trace.length}` : "старт…"}
          </p>
        </div>
      </div>
    </div>
  );
}
