"use client";
import { useState } from 'react';
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import styles from './RSVPForm.module.css';

export default function RSVPForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    attending: 'yes',
    guests: '1',
    wishes: ''
  });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      // Basic validation
      if (!formData.name || !formData.phone) {
        throw new Error('Please fill in your name and phone number.');
      }

      // Check for duplicate phone number
      const q = query(collection(db, 'rsvps'), where('phone', '==', formData.phone));
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        throw new Error('An RSVP with this phone number has already been submitted.');
      }

      // Add to Firestore
      await addDoc(collection(db, 'rsvps'), {
        ...formData,
        guests: parseInt(formData.guests, 10),
        timestamp: new Date()
      });

      setStatus('success');
    } catch (error) {
      console.error("Error adding document: ", error);
      setStatus('error');
      setErrorMessage(error.message || 'Something went wrong. Please try again or contact us directly.');
    }
  };

  if (status === 'success') {
    return (
      <section className={styles.section}>
        <div className={styles.successMessage}>
          <h3>Thank You!</h3>
          <p>Your RSVP has been successfully received.</p>
          <p>We look forward to sharing this beautiful day with you.</p>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <div className={`fade-in ${styles.container}`}>
        <h2 className={styles.title}>RSVP</h2>
        <p className={styles.subtitle}>Please let us know if you can make it</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className={styles.input}
              placeholder="e.g. John Doe"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className={styles.input}
              placeholder="For duplicate prevention"
            />
          </div>

          <div className={styles.formGroup}>
            <label>Will you attend?</label>
            <div className={styles.radioGroup}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="attending"
                  value="yes"
                  checked={formData.attending === 'yes'}
                  onChange={handleChange}
                />
                Joyfully Accepts
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="attending"
                  value="no"
                  checked={formData.attending === 'no'}
                  onChange={handleChange}
                />
                Regretfully Declines
              </label>
            </div>
          </div>

          {formData.attending === 'yes' && (
            <div className={styles.formGroup}>
              <label htmlFor="guests">Number of Guests (including yourself)</label>
              <select
                id="guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className={styles.input}
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>
          )}

          <div className={styles.formGroup}>
            <label htmlFor="wishes">Wishes for the Couple (Optional)</label>
            <textarea
              id="wishes"
              name="wishes"
              rows="3"
              value={formData.wishes}
              onChange={handleChange}
              className={styles.input}
            ></textarea>
          </div>

          {status === 'error' && (
            <div className={styles.error}>{errorMessage}</div>
          )}

          <button 
            type="submit" 
            className={styles.submitBtn}
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? 'Submitting...' : 'Send RSVP'}
          </button>
        </form>
      </div>
    </section>
  );
}
