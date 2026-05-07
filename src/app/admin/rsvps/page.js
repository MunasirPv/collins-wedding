"use client";
import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import styles from './admin.module.css';

export default function AdminRSVPs() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [rsvps, setRsvps] = useState([]);
  const [loading, setLoading] = useState(true);

  // Stats
  const [stats, setStats] = useState({
    totalRsvps: 0,
    attendingGuests: 0,
    declined: 0
  });

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'collins2026') {
      setIsAuthenticated(true);
      fetchRsvps();
    } else {
      setError('Incorrect passcode');
    }
  };

  const fetchRsvps = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'rsvps'), orderBy('timestamp', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const rsvpData = [];
      let attending = 0;
      let declined = 0;

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        rsvpData.push({ id: doc.id, ...data });
        
        if (data.attending === 'yes') {
          attending += (data.guests || 1);
        } else {
          declined += 1;
        }
      });

      setRsvps(rsvpData);
      setStats({
        totalRsvps: rsvpData.length,
        attendingGuests: attending,
        declined: declined
      });
    } catch (err) {
      console.error("Error fetching RSVPs:", err);
      setError('Failed to load RSVPs. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className={styles.container}>
        <div className={styles.passwordContainer}>
          <form onSubmit={handleLogin} className={`fade-in ${styles.passwordForm}`}>
            <h2 className={styles.title}>Admin Access</h2>
            <p>Please enter the passcode to view RSVPs</p>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.passwordInput}
              placeholder="Passcode"
              required
            />
            {error && <div className={styles.error}>{error}</div>}
            <button type="submit" className={styles.submitBtn}>
              Enter
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={`fade-in`}>
        <div className={styles.adminHeader}>
          <h1 className={styles.title}>RSVP Dashboard</h1>
          <p className="script-font" style={{ fontSize: '1.5rem' }}>Collins & Namitha</p>
        </div>

        {loading ? (
          <div className={styles.loading}>Loading RSVPs...</div>
        ) : (
          <>
            <div className={styles.statsContainer}>
              <div className={styles.statCard}>
                <div className={styles.statValue}>{stats.totalRsvps}</div>
                <div className={styles.statLabel}>Total Submissions</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statValue}>{stats.attendingGuests}</div>
                <div className={styles.statLabel}>Guests Attending</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statValue}>{stats.declined}</div>
                <div className={styles.statLabel}>Declined</div>
              </div>
            </div>

            <div className={styles.tableContainer}>
              {rsvps.length === 0 ? (
                <div className={styles.emptyState}>No RSVPs received yet.</div>
              ) : (
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th className={styles.th}>Name</th>
                      <th className={styles.th}>Phone</th>
                      <th className={styles.th}>Status</th>
                      <th className={styles.th}>Guests</th>
                      <th className={styles.th}>Wishes</th>
                      <th className={styles.th}>Date Submitted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rsvps.map((rsvp) => (
                      <tr key={rsvp.id} className={styles.tr}>
                        <td className={styles.td}><strong>{rsvp.name}</strong></td>
                        <td className={styles.td}>{rsvp.phone}</td>
                        <td className={styles.td}>
                          <span className={`${styles.badge} ${rsvp.attending === 'yes' ? styles.attending : styles.declined}`}>
                            {rsvp.attending === 'yes' ? 'Attending' : 'Declined'}
                          </span>
                        </td>
                        <td className={styles.td}>{rsvp.attending === 'yes' ? rsvp.guests : '-'}</td>
                        <td className={styles.td}>
                          <span style={{ fontSize: '0.9rem', color: '#555' }}>
                            {rsvp.wishes || '-'}
                          </span>
                        </td>
                        <td className={styles.td}>
                          <span style={{ fontSize: '0.85rem', color: '#666' }}>
                            {rsvp.timestamp ? new Date(rsvp.timestamp.seconds * 1000).toLocaleString() : 'N/A'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
