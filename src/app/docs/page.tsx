import type { Metadata } from "next";
import { courseDocs, viewUrl } from "@/data/docs";
import { downloadUrl } from "@/data/materials";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Документи курсу | АОП",
};

export default function DocsPage() {
  return (
    <div className={styles.page}>
      <h1 className="page-title">Документи курсу</h1>
      <p className="page-subtitle">
        Навчальна програма дисципліни та методичні вказівки до курсової роботи.
      </p>

      <ul className={styles.list}>
        {courseDocs.map((d) => (
          <li key={d.slug} className={styles.card}>
            <span className={styles.format}>{d.format.toUpperCase()}</span>
            <h2 className={styles.title}>{d.title}</h2>
            {d.description && (
              <p className={styles.description}>{d.description}</p>
            )}

            {d.driveId ? (
              <div className={styles.actions}>
                <a
                  href={viewUrl(d.driveId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.view}
                >
                  Переглянути
                </a>
                <a href={downloadUrl(d.driveId)} className={styles.download}>
                  Завантажити
                </a>
              </div>
            ) : (
              <p className={styles.empty}>Документ ще не додано.</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
