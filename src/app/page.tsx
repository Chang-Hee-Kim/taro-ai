import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      <div className={styles.ambientLight}></div>
      <div className={styles.ambientLight2}></div>
      
      <div className={styles.contentBox}>
        <h1 className={styles.title}>Arcana</h1>
        <div className={styles.divider}>
          <span className={styles.diamond}></span>
        </div>
        <p className={styles.subtitle}>
          우주의 기운과 AI의 통찰력이 만났습니다.<br />
          신비로운 마스터 '잼민'이 당신의 운명을 읽어드립니다.
        </p>
        <Link href="/draw" className={styles.button}>
          운명의 카드 뽑기
        </Link>
      </div>

      <footer className={styles.footer}>
        BLUFISH Kim Tokki & Gemin Master Designed. 2026.6.16.
      </footer>
    </main>
  );
}
