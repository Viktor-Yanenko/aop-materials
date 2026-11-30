import type { Metadata } from "next";
import { courseDocs } from "@/data/docs";
import MaterialViewer, {
  type ViewerFile,
} from "@/components/MaterialViewer/MaterialViewer";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Документи курсу | АОП",
};

// документи з уже вписаним ID стають вкладками переглядача
const files: ViewerFile[] = courseDocs
  .filter((d) => d.driveId)
  .map((d) => ({ label: d.shortTitle, id: d.driveId, format: d.format }));

export default function DocsPage() {
  return (
    <div className={styles.page}>
      <h1 className="page-title">Документи курсу</h1>
      <p className="page-subtitle">
        Навчальна програма дисципліни та методичні вказівки до курсової роботи.
      </p>

      {files.length > 0 ? (
        <MaterialViewer files={files} />
      ) : (
        <p className={styles.empty}>Документи ще не додано.</p>
      )}
    </div>
  );
}
