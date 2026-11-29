"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { runPython, stopPython } from "@/lib/python";
import styles from "./PythonRunner.module.css";

interface Props {
  code: string; // початковий код
  input?: string; // початкові вхідні дані для input()
  rows?: number; // висота редактора в рядках
}

type Status = "idle" | "loading" | "running";
interface Chunk {
  text: string;
  kind: "out" | "err";
}

const INDENT = "    ";

export default function PythonRunner({
  code: initialCode,
  input: initialInput = "",
  rows = 12,
}: Props) {
  const [code, setCode] = useState(initialCode);
  const [input, setInput] = useState(initialInput);
  const [output, setOutput] = useState<Chunk[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<string | null>(null);
  const editor = useRef<HTMLTextAreaElement>(null);

  const busy = status !== "idle";

  async function run() {
    if (busy) return;
    setOutput([]);
    setResult(null);
    let started = 0;

    const error = await runPython(code, input, {
      onLoading: () => setStatus("loading"),
      onStart: () => {
        setStatus("running");
        started = performance.now();
      },
      onOutput: (text, kind) =>
        setOutput((prev) => {
          // склеюємо шматки одного типу, щоб не плодити зайвих span
          const last = prev[prev.length - 1];
          if (last?.kind === kind)
            return [...prev.slice(0, -1), { text: last.text + text, kind }];
          return [...prev, { text, kind }];
        }),
    });

    if (error) setOutput((prev) => [...prev, { text: error, kind: "err" }]);
    const seconds = ((performance.now() - started) / 1000).toFixed(2);
    setResult(error ? "Помилка" : `Готово за ${seconds} с`);
    setStatus("idle");
  }

  // Tab ставить відступ, Enter зберігає відступ, Ctrl+Enter запускає код
  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    const el = e.currentTarget;
    const { selectionStart: start, selectionEnd: end, value } = el;

    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      run();
      return;
    }

    let insert: string | null = null;
    if (e.key === "Tab" && !e.shiftKey && start === end) {
      insert = INDENT;
    } else if (e.key === "Enter" && !e.shiftKey) {
      const lineStart = value.lastIndexOf("\n", start - 1) + 1;
      const line = value.slice(lineStart, start);
      const indent = line.match(/^\s*/)![0];
      // після двокрапки (if, for, def...) додаємо ще один відступ
      insert = "\n" + indent + (line.trimEnd().endsWith(":") ? INDENT : "");
    }
    if (insert === null) return;

    e.preventDefault();
    const cursor = start + insert.length;
    setCode(value.slice(0, start) + insert + value.slice(end));
    // повертаємо курсор одразу після вставленого тексту
    requestAnimationFrame(() =>
      editor.current?.setSelectionRange(cursor, cursor),
    );
  }

  function reset() {
    setCode(initialCode);
    setInput(initialInput);
    setOutput([]);
    setResult(null);
  }

  return (
    <div className={styles.runner}>
      <div className={styles.toolbar}>
        <span className={styles.file}>main.py</span>
        <div className={styles.actions}>
          {code !== initialCode && !busy && (
            <button type="button" className={styles.ghost} onClick={reset}>
              Скинути
            </button>
          )}
          {busy ? (
            <button type="button" className={styles.stop} onClick={stopPython}>
              Зупинити
            </button>
          ) : (
            <button
              type="button"
              className={styles.run}
              onClick={run}
              title="Ctrl + Enter"
            >
              Запустити
            </button>
          )}
        </div>
      </div>

      <textarea
        ref={editor}
        className={styles.editor}
        value={code}
        onChange={(e) => setCode(e.target.value)}
        onKeyDown={onKeyDown}
        rows={rows}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        wrap="off"
        aria-label="Код на Python"
      />

      <label className={styles.inputBox}>
        <span className={styles.label}>
          Вхідні дані{" "}
          <span className={styles.hint}>
            кожен рядок це відповідь на один input()
          </span>
        </span>
        <textarea
          className={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={2}
          spellCheck={false}
          wrap="off"
        />
      </label>

      <div className={styles.outputBox}>
        <div className={styles.label}>
          Результат
          <span className={styles.status} aria-live="polite">
            {status === "loading" &&
              "Завантаження Python… перший запуск триває кілька секунд"}
            {status === "running" && "Виконується…"}
            {status === "idle" && result}
          </span>
        </div>
        <pre className={styles.output}>
          {output.length === 0 && status === "idle" && !result && (
            <span className={styles.placeholder}>
              Натисніть «Запустити» або Ctrl + Enter
            </span>
          )}
          {output.map((c, i) => (
            <span key={i} className={c.kind === "err" ? styles.err : undefined}>
              {c.text}
            </span>
          ))}
        </pre>
      </div>
    </div>
  );
}
