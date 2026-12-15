"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { runPython, stopPython } from "@/lib/python";
import CatLoader from "@/components/CatLoader/CatLoader";
import styles from "./PythonRunner.module.css";

interface Props {
  code: string; // початковий код
  rows?: number; // висота редактора в рядках
}

type Status = "idle" | "loading" | "running" | "waiting";
interface Chunk {
  text: string;
  kind: "out" | "err" | "in"; // in = те, що ввів користувач
}

const INDENT = "    ";

export default function PythonRunner({ code: initialCode, rows = 12 }: Props) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<Chunk[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<string | null>(null);
  // коли програма чекає на input(): функція, що передає рядок у Python
  const [answer, setAnswer] = useState<((value: string) => void) | null>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const field = useRef<HTMLInputElement>(null);

  const busy = status !== "idle";

  // додає текст у результат, склеюючи шматки одного типу
  function print(text: string, kind: Chunk["kind"]) {
    setOutput((prev) => {
      const last = prev[prev.length - 1];
      if (last?.kind === kind)
        return [...prev.slice(0, -1), { text: last.text + text, kind }];
      return [...prev, { text, kind }];
    });
  }

  async function run() {
    if (busy) return;
    setOutput([]);
    setResult(null);

    const error = await runPython(code, {
      onLoading: () => setStatus("loading"),
      onStart: () => setStatus("running"),
      onOutput: print,
      onInput: (send) => {
        setStatus("waiting");
        setAnswer(() => send);
      },
    });

    setAnswer(null);
    if (error) {
      // помилку завжди з нового рядка
      setOutput((prev) => {
        const last = prev[prev.length - 1];
        const newline = last && !last.text.endsWith("\n") ? "\n" : "";
        return [...prev, { text: newline + error, kind: "err" }];
      });
    }
    setResult(error ? "Помилка" : "Програма завершилась");
    setStatus("idle");
  }

  // Enter у полі введення: показуємо рядок у результаті і віддаємо в Python
  function onAnswerKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "Enter" || !answer) return;
    const value = e.currentTarget.value;
    print(value + "\n", "in");
    answer(value);
    setAnswer(null);
    setStatus("running");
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

      {/* клік по результату ставить курсор у поле введення */}
      <div className={styles.outputBox} onClick={() => field.current?.focus()}>
        <div className={styles.label}>
          Результат
          <span className={styles.status} aria-live="polite">
            {status === "loading" &&
              "Завантаження Python… перший запуск триває кілька секунд"}
            {status === "running" && "Виконується…"}
            {status === "waiting" &&
              "Чекає на введення: надрукуйте відповідь і натисніть Enter"}
            {status === "idle" && result}
          </span>
        </div>
        {/* перший запуск: поки Python вантажиться, грається котик */}
        {status === "loading" && (
          <CatLoader size="sm" label="Котик розмотує Python" />
        )}
        <pre className={styles.output} hidden={status === "loading"}>
          {output.length === 0 && status === "idle" && !result && (
            <span className={styles.placeholder}>
              Натисніть «Запустити» або Ctrl + Enter
            </span>
          )}
          {output.map((c, i) => (
            <span
              key={i}
              className={c.kind === "out" ? undefined : styles[c.kind]}
            >
              {c.text}
            </span>
          ))}
          {answer && (
            <input
              ref={field}
              className={styles.field}
              onKeyDown={onAnswerKey}
              autoFocus
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              aria-label="Введення для input()"
            />
          )}
        </pre>
      </div>
    </div>
  );
}
