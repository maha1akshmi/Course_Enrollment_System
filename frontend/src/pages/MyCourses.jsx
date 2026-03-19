import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function MyCourses() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {
    try {
      const response = await api.get('/enrollments/my');
      setEnrollments(response.data);
    } catch (err) {
      setError('Failed to load your courses.');
    } finally {
      setLoading(false);
    }
  };

  const handleUnenroll = async (enrollmentId) => {
    try {
      await api.delete(`/enrollments/${enrollmentId}`);
      setMessage('Unenrolled successfully.');
      setEnrollments(enrollments.filter((e) => e.id !== enrollmentId));
    } catch (err) {
      setMessage('Failed to unenroll.');
    }
  };

  if (loading) return <div style={styles.center}><div className="animate-fade-in text-gradient" style={{fontSize: '20px'}}>Loading your courses...</div></div>;
  if (error) return <div style={{ ...styles.center, color: '#fb7185' }}>{error}</div>;

  return (
    <div style={styles.container} className="animate-fade-in">
      <div style={styles.header}>
        <h2 style={styles.heading} className="text-gradient">My Learning Path</h2>
        <span style={styles.count}>{enrollments.length} enrolled</span>
      </div>

      {message && (
        <div className="animate-fade-in" style={styles.message}>{message}</div>
      )}

      {enrollments.length === 0 ? (
        <div className="glass-panel animate-fade-in" style={styles.emptyBox}>
          <div style={{fontSize: '48px', marginBottom: '16px'}}>📚</div>
          <h3 style={{fontSize: '20px', color: '#fff', marginBottom: '8px'}}>No Active Courses</h3>
          <p style={styles.emptyText}>You haven&apos;t enrolled in any courses yet. Start your journey today!</p>
          <a href="/courses" className="btn btn-primary">Explore Courses</a>
        </div>
      ) : (
        <div style={styles.grid}>
          {enrollments.map((enrollment, i) => (
            <div key={enrollment.id} className={`glass-card stagger-${(i % 5) + 1} animate-fade-in`} style={styles.card}>
              <div style={styles.cardTop}>
                <span style={styles.credits}>{enrollment.course.credits} Credits</span>
              </div>
              <h3 style={styles.title}>{enrollment.course.title}</h3>
              <p style={styles.description}>{enrollment.course.description}</p>
              
              <div style={{marginTop: 'auto'}}>
                <div style={styles.instructorWrapper}>
                  <div>
                    <p style={styles.instructorLabel}>Instructor</p>
                    <p style={styles.instructorName}>{enrollment.course.instructor}</p>
                  </div>
                </div>
                
                <div style={{ marginBottom: '16px' }}>
                  <p style={styles.instructorLabel}>Enrolled On</p>
                  <p style={styles.date}>
                    {new Date(enrollment.enrolledAt).toLocaleDateString('en-US', {
                      year: 'numeric', month: 'long', day: 'numeric',
                    })}
                  </p>
                </div>

                <button
                  className="btn btn-danger"
                  style={{width: '100%'}}
                  onClick={() => handleUnenroll(enrollment.id)}
                >
                  Unenroll
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: '32px', maxWidth: '1280px', margin: '0 auto' },
  header: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' },
  heading: { fontSize: '32px', fontWeight: '800' },
  count: { background: 'rgba(52, 211, 153, 0.2)', color: '#34d399', fontSize: '13px', fontWeight: '700', padding: '4px 12px', borderRadius: '20px', border: '1px solid rgba(52, 211, 153, 0.3)' },
  message: { padding: '16px 20px', borderRadius: 'var(--radius-sm)', marginBottom: '24px', fontSize: '15px', background: 'rgba(52, 211, 153, 0.15)', color: '#34d399', borderLeft: '4px solid #10b981' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' },
  card: { padding: '24px', minHeight: '320px' },
  cardTop: { display: 'flex', justifyContent: 'flex-end', marginBottom: '12px' },
  credits: { background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8', fontSize: '12px', fontWeight: '700', padding: '4px 12px', borderRadius: '20px', border: '1px solid rgba(56, 189, 248, 0.3)' },
  title: { fontSize: '20px', fontWeight: '700', color: '#fff', marginBottom: '12px', lineHeight: '1.3' },
  description: { fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6', flexGrow: 1, marginBottom: '24px' },
  instructorWrapper: { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderTop: '1px solid var(--border)', marginBottom: '12px' },
  instructorLabel: { fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' },
  instructorName: { fontSize: '14px', fontWeight: '600', color: '#fff' },
  date: { fontSize: '14px', color: '#fff', fontWeight: '500' },
  emptyBox: { textAlign: 'center', padding: '80px 20px', maxWidth: '500px', margin: '60px auto' },
  emptyText: { color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '24px', lineHeight: '1.6' },
  center: { textAlign: 'center', marginTop: '100px', padding: '40px' },
};
