import Hero from '@/components/Hero';
import EventDetails from '@/components/EventDetails';
import RSVPForm from '@/components/RSVPForm';

export default function Home() {
  return (
    <main>
      <Hero />
      <EventDetails />
      <RSVPForm />
      
      <footer style={{ padding: '2rem', textAlign: 'center', backgroundColor: 'var(--bg-cream)', color: 'var(--text-dark-green)', fontSize: '0.9rem' }}>
        <p>© {new Date().getFullYear()} Collins & Namitha. All rights reserved.</p>
      </footer>
    </main>
  );
}
