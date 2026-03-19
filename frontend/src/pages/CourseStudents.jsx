import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function CourseStudents() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [courseName, setCourseName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [courseRes, studentsRes] = await Promise.all([
        api.get(`/courses/${id}`),
        api.get(`/courses/${id}/students`),
      ]);
      setCourseName(courseRes.data.title);
      setStudents(studentsRes.data);
    } catch (err) {
      setError('Failed to load student data.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={styles.center}><div className="animate-fade-in text-gradient" style={{fontSize: '20px'}}>Loading students...</div></div>;
  if (error) return <div style={{ ...styles.center, color: '#fb7185' }}>{error}</div>;

  return (
    <div style={styles.container} className="animate-fade-in">
      <button className="btn btn-secondary" style={styles.backBtn} onClick={() => navigate('/courses')}>
        ← Back to Courses
      </button>

      <div style={styles.header}>
        <h2 style={styles.heading} className="text-gradient">{courseName}</h2>
        <span style={styles.badge}>{students.length} Students Enrolled</span>
      </div>

      {students.length === 0 ? (
        <div className="glass-panel animate-fade-in" style={styles.empty}>
          <p>No students enrolled in this course yet.</p>
        </div>
      ) : (
        <div className="glass-panel animate-fade-in stagger-1" style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>No.</th>
                <th style={styles.th}>Student Name</th>
                <th style={styles.th}>Email Address</th>
                <th style={styles.th}>Enrollment Date</th>
              </tr>
            </thead>
            <tbody>
              {students.map((enrollment, index) => (
                <tr key={enrollment.id} style={styles.tr}>
                  <td style={styles.td}>
                    <span style={styles.indexBadge}>{index + 1}</span>
                  </td>
                  <td style={{ ...styles.td, fontWeight: '600', color: '#fff' }}>
                    {enrollment.user.name}
                  </td>
                  <td style={styles.td}>{enrollment.user.email}</td>
                  <td style={styles.td}>
                    {new Date(enrollment.enrolledAt).toLocaleDateString('en-US', {
                      year: 'numeric', month: 'short', day: 'numeric',
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: '32px', maxWidth: '1000px', margin: '0 auto' },
  backBtn: { marginBottom: '24px', padding: '10px 20px', fontSize: '14px', borderRadius: '30px' },
  header: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' },
  heading: { fontSize: '28px', fontWeight: '800' },
  badge: { background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', fontSize: '13px', fontWeight: '700', padding: '4px 12px', borderRadius: '20px', border: '1px solid rgba(99, 102, 241, 0.3)' },
  tableWrapper: { borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.1)' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  th: { padding: '18px 24px', background: 'rgba(15, 23, 42, 0.6)', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' },
  tr: { transition: 'background var(--transition-fast)', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' },
  td: { padding: '16px 24px', fontSize: '15px', color: 'var(--text-secondary)' },
  indexBadge: { background: 'rgba(255, 255, 255, 0.1)', width: '28px', height: '28px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontSize: '13px', fontWeight: '600', color: '#fff' },
  empty: { textAlign: 'center', padding: '60px 20px', fontSize: '16px', color: 'var(--text-secondary)' },
  center: { textAlign: 'center', marginTop: '100px', padding: '40px' },
};
