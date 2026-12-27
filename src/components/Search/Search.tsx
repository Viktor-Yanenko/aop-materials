"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSection, type Material } from "@/data/materials";
import { searchMaterials, highlight, tokenize } from "@/lib/search";
import styles from "./Search.module.css";

// Коротка мітка: «Лекція 5», «ПР 12»
const shortLabel = (m: Material) =>
  `${m.type === "lecture" ? "Лекція" : "ПР"} ${m.number}`;

export default function Search() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = searchMaterials(query);
  const tokens = tokenize(query);

  const open = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery("");
    setActive(0);
    dialog.showModal();
    inputRef.current?.focus();
  };

  const close = () => dialogRef.current?.close();

  // Гарячі клавіші: Ctrl+K / ⌘K або «/» (якщо курсор не в полі вводу)
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing =
        target.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Активний рядок завжди видно в списку
  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  // Стрілки рухають вибір, Enter відкриває (Esc закриває сам dialog)
  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      router.push(`/materials/${results[active].slug}`);
      close();
    }
  };

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={open}
        aria-label="Пошук матеріалів"
        title="Пошук (Ctrl+K)"
      >
        <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label="Пошук матеріалів"
        // клік по затемненню навколо вікна закриває його
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className={styles.field}>
          <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            className={styles.input}
            type="search"
            placeholder="Назва або номер: цикли, лекція 12, пр 3…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            aria-label="Пошук"
            aria-controls="search-results"
            aria-activedescendant={
              results.length > 0 ? `search-${results[active]?.slug}` : undefined
            }
            autoComplete="off"
            spellCheck={false}
          />
          <button type="button" className={styles.esc} onClick={close}>
            Esc
          </button>
        </div>

        {tokens.length === 0 ? (
          <p className={styles.hint}>
            Шукає лекції та практичні за назвою, номером, описом і розділом.
          </p>
        ) : results.length === 0 ? (
          <p className={styles.hint}>
            Нічого не знайдено за запитом «{query.trim()}».
          </p>
        ) : (
          <ul
            ref={listRef}
            id="search-results"
            className={styles.results}
            role="listbox"
          >
            {results.map((m, i) => (
              <li
                key={m.slug}
                id={`search-${m.slug}`}
                data-index={i}
                role="option"
                aria-selected={i === active}
              >
                <Link
                  href={`/materials/${m.slug}`}
                  className={`${styles.item} ${i === active ? styles.current : ""}`}
                  onClick={close}
                  onMouseMove={() => setActive(i)}
                  tabIndex={-1}
                >
                  <span
                    className={`${styles.label} ${
                      m.type === "practical" ? styles.practical : ""
                    }`}
                  >
                    {shortLabel(m)}
                  </span>
                  <span className={styles.title}>
                    {highlight(m.title, tokens).map((p, j) =>
                      p.match ? <mark key={j}>{p.text}</mark> : p.text,
                    )}
                  </span>
                  <span className={styles.meta}>
                    Розділ {getSection(m.section)?.number}
                    {!m.driveId && " · ще не додано"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <p className={styles.footer}>
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> вибір
          </span>
          <span>
            <kbd>Enter</kbd> відкрити
          </span>
          <span>
            <kbd>Ctrl</kbd> <kbd>K</kbd> пошук з будь-якої сторінки
          </span>
        </p>
      </dialog>
    </>
  );
}
