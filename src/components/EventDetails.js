import styles from './EventDetails.module.css';

export default function EventDetails() {
  return (
    <section className={styles.section}>
      <div className={`fade-in ${styles.container}`}>
        
        <div className={styles.parentsSection}>
          <div className={styles.parentsBlock}>
            <p className={styles.label}>Son of</p>
            <h3 className={styles.parentsName}>Rev. Vinoji Thomas & Rani Vinoji</h3>
            <p className={styles.address}>Ennackal House, Pakkil P.O., Kottayam – 686012</p>
          </div>
          
          <div className={styles.parentsBlock}>
            <p className={styles.label}>Daughter of</p>
            <h3 className={styles.parentsName}>Mr. Lalu Kurian & Mrs. Shalini Lalu</h3>
            <p className={styles.address}>Perathottiyil House, Pampady P.O., Kottayam – 686502</p>
          </div>
        </div>

        <p className={styles.solemnized}>
          Which, by the grace of God, will be solemnized on
        </p>

        <div className={styles.dateTimeVenue}>
          <div className={styles.dateBlock}>
            <div className={styles.day}>WEDNESDAY</div>
            <div className={styles.dateInfo}>
              <span className={styles.dateNum}>10<sup>TH</sup></span>
              <span className={styles.monthYear}>JUNE 2026</span>
            </div>
            <div className={styles.time}>10:30 AM</div>
          </div>

          <div className={styles.venueBlock}>
            <div className={styles.icon}>📍</div>
            <h3 className={styles.venueName}>Maniyattu Auditorium</h3>
            <p className={styles.venueAddress}>Kumbanad, Thiruvalla, Kerala</p>
            
            <div className={styles.auspices}>
              <p className={styles.auspicesLabel}>Under the auspices of</p>
              <p className={styles.chapel}>IPC Hebron Chapel, Kumbanad, Thiruvalla</p>
            </div>
          </div>
        </div>

        <div className={styles.reception}>
          <div className={styles.icon}>🍽️</div>
          <p>Reception to follow at the same venue</p>
        </div>

        <div className={styles.compliments}>
          <p>Best compliments from</p>
          <h4>Chrisma Vinoji</h4>
        </div>

      </div>
    </section>
  );
}
