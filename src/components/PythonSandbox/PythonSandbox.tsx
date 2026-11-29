"use client";

import { useState } from "react";
import { pythonExamples } from "@/data/pythonExamples";
import PythonRunner from "@/components/PythonRunner/PythonRunner";
import styles from "./PythonSandbox.module.css";

export default function PythonSandbox() {
  const [active, setActive] = useState(0);
  const example = pythonExamples[active];

  return (
    <div>
      <div className={styles.examples} role="group" aria-label="Приклади">
        <span className={styles.caption}>Приклади:</span>
        {pythonExamples.map((ex, i) => (
          <button
            key={ex.slug}
            type="button"
            aria-pressed={i === active}
            className={`${styles.chip} ${i === active ? styles.chipActive : ""}`}
            onClick={() => setActive(i)}
          >
            {ex.title}
          </button>
        ))}
      </div>

      {/* key: при виборі іншого прикладу редактор створюється заново */}
      <PythonRunner
        key={example.slug}
        code={example.code}
        input={example.input}
        rows={14}
      />
    </div>
  );
}
