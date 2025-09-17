import styles from "./profile-card.module.css";
import foto from "../../img/anne.jpg";

export default function ProfileCard() {
  return (
    <div className={styles.container}>
      <div className={styles.textWrapper}>
        <h1 className={styles.title}>
          Hi, I am <br />
          Anne Takano.
        </h1>
        <p className={styles.paragraph}>
          A Curitiba based front-end developer passionate about building
          accessible and user friendly websites.{" "}
        </p>
      </div>
      <div className={styles.imgWrapper}>
        <img className={styles.img} src={foto} alt="Foto de Anne Takano" />
      </div>
    </div>
  );
}
