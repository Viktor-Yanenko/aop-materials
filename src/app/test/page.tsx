import type { Metadata } from "next";
import { quiz, quizUrl, quizEmbedUrl } from "@/data/quiz";
import CatLoader from "@/components/CatLoader/CatLoader";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Підсумковий тест | АОП",
};

export default function TestPage() {
  const { formId, embed } = quiz;

  return (
    <div className={styles.page}>
      <h1 className="page-title">{quiz.title}</h1>
      <p className="page-subtitle">{quiz.description}</p>

      {!formId ? (
        <p className={styles.empty}>Тест ще не опубліковано.</p>
      ) : (
        <>
          <div className={styles.bar}>
            <p className={styles.hint}>
              {embed
                ? "Якщо форма не відображається або на телефоні незручно, відкрийте її окремо."
                : "Тест відкриється в Google Формах у новій вкладці."}
            </p>
            <a
              href={quizUrl(formId)}
              target="_blank"
              rel="noopener noreferrer"
              className={embed ? styles.open : styles.openPrimary}
            >
              {embed ? "Відкрити в новій вкладці" : "Відкрити тест"}
            </a>
          </div>

          {embed && (
            <div className={styles.frame}>
              {/* видно лише поки форма вантажиться: iframe перекриває цей напис */}
              <div className={styles.loading}>
                <CatLoader
                  label="Завантаження тесту"
                  hint="Форма не з’являється? Відкрийте її в новій вкладці кнопкою вище."
                />
              </div>
              <iframe
                src={quizEmbedUrl(formId)}
                title={quiz.title}
                className={styles.iframe}
              >
                Завантаження…
              </iframe>
            </div>
          )}
        </>
      )}
    </div>
  );
}
