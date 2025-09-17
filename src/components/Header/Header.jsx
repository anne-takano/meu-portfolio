import styles from "./header.module.css";

export default function Header() {
  return (
    <header className={styles.container}>
      <p className={styles.title}>ANNE TAKANO</p>
      <span className={`material-symbols-outlined ${styles.menuIcon}`}>
        menu
      </span>
    </header>
  );
}
