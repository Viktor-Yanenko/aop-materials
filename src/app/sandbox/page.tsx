import type { Metadata } from "next";
import PythonSandbox from "@/components/PythonSandbox/PythonSandbox";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Пісочниця Python | АОП",
};

export default function SandboxPage() {
  return (
    <div className={styles.page}>
      <h1 className="page-title">Пісочниця Python</h1>
      <p className="page-subtitle">
        Пишіть і запускайте код просто в браузері, нічого не встановлюючи.
        Python завантажується під час першого запуску.
      </p>
      <PythonSandbox />
    </div>
  );
}
