import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}>
        <div className={`fade-in ${styles.content}`}>
          <div className={styles.monogram}>
            <span>C</span>
            <span className={styles.heart}>♥</span>
            <span>N</span>
          </div>
          
          <p className={styles.verse}>
            "This is the Lord's doing; it is marvelous in our eyes."<br/>
            (Psalms 118:23)
          </p>

          <p className={styles.inviteText}>
            We cordially invite you and your family to the wedding of
          </p>

          <h1 className={styles.names}>
            Collins Vinoji Ennackal
          </h1>
          <span className={styles.withText}>with</span>
          <h1 className={styles.names}>
            Namitha Kurian
          </h1>
        </div>
      </div>
    </section>
  );
}
