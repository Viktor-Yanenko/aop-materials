import styles from "./CatLoader.module.css";

interface Props {
  label?: string; // підпис під котиком
  hint?: string; // з'являється, якщо завантаження затягнулося
  size?: "sm" | "md";
}

// Котик грається клубком, поки щось вантажиться.
// Серверний компонент: уся анімація на CSS, JavaScript не потрібен.
export default function CatLoader({
  label = "Завантаження",
  hint,
  size = "md",
}: Props) {
  return (
    <div
      className={`${styles.loader} ${size === "sm" ? styles.sm : ""}`}
      role="status"
    >
      <svg
        className={styles.cat}
        viewBox="0 0 140 84"
        aria-hidden="true"
        focusable="false"
      >
        {/* підлога */}
        <path className={styles.floor} d="M6 78H134" />

        {/* хвіст: гойдається від основи */}
        <path
          className={`${styles.line} ${styles.tail}`}
          d="M30 72C14 72 10 60 14 50C17 42 24 42 24 48"
        />

        {/* тулуб */}
        <path
          className={`${styles.line} ${styles.body}`}
          d="M30 76C25 60 30 44 46 40C60 37 70 48 70 62C70 70 68 74 66 76Z"
        />
        {/* задня лапка */}
        <path className={styles.line} d="M36 76C36 70 42 68 46 72" />

        {/* передня лапка: б'є по клубку */}
        <g className={styles.paw}>
          <path className={styles.line} d="M62 58C66 64 72 70 80 72" />
          <circle className={styles.pawPad} cx="81" cy="72" r="2.8" />
        </g>

        {/* голова */}
        <g className={styles.head}>
          <path
            className={`${styles.line} ${styles.body}`}
            d="M44 22L46 6L56 15C59 14 63 14 66 15L76 7L77 23C80 27 80 34 77 38C73 44 66 46 60 46C53 46 46 43 43 37C41 32 41 26 44 22Z"
          />
          {/* вушка зсередини */}
          <path className={styles.ear} d="M47.5 11L48.5 18L53 15Z" />
          <path className={styles.ear} d="M73.5 12L73 19L69 16Z" />
          {/* очі кліпають */}
          <g className={styles.eyes}>
            <ellipse cx="53" cy="28" rx="2.4" ry="3" />
            <ellipse cx="68" cy="28" rx="2.4" ry="3" />
          </g>
          {/* носик і ротик */}
          <path className={styles.nose} d="M58.5 33H62.5L60.5 35.5Z" />
          <path
            className={styles.thin}
            d="M60.5 35.5C60 38 57.5 38.5 56 37M60.5 35.5C61 38 63.5 38.5 65 37"
          />
          {/* вуса */}
          <path
            className={styles.thin}
            d="M49 34L38 32M49 36.5L39 38M72 34L83 32M72 36.5L82 38"
          />
        </g>

        {/* клубок з ниткою: відкочується після удару і повертається */}
        <g transform="translate(-6 0)">
          <g className={styles.ball}>
            <path
              className={styles.thread}
              d="M107 73C113 78 119 72 125 76S131 78 134 77"
            />
            <g className={styles.ballSpin}>
              <circle className={styles.yarn} cx="100" cy="69" r="9" />
              <path
                className={styles.yarnLine}
                d="M92.5 64.5C97 67 103 67 107.5 64M91.5 70C97 73 104 73 108.5 69.5M95 76C99 72 103 63 101.5 60.2"
              />
            </g>
          </g>
        </g>
      </svg>

      <p className={styles.label}>
        {label}
        <span className={styles.dots} aria-hidden="true">
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </span>
      </p>
      {hint && <p className={styles.hint}>{hint}</p>}
    </div>
  );
}
