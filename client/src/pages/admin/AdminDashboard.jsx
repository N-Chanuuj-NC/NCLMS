<<<<<<< HEAD
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';

const AdminDashboard = () => {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <h1 className="text-xl font-bold text-primary-600">LMS Admin</h1>
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-500">Logged in as {user?.role}</span>
                            <Button
                                variant="secondary"
                                onClick={logout}
                                className="!w-auto !py-2 !px-4"
                            >
                                Logout
                            </Button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Admin Overview</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        <Button onClick={() => window.location.href = '/admin/users'}>Manage Users</Button>
                        <Button onClick={() => window.location.href = '/admin/courses'}>Manage Courses</Button>
                        <Button onClick={() => window.location.href = '/admin/reports'}>View Reports</Button>
                        <Button onClick={() => window.location.href = '/admin/settings'}>Settings</Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        {['Total Users', 'Active Courses', 'Total Revenue', 'System Status'].map((stat) => (
                            <div key={stat} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                <p className="text-sm text-gray-500 font-medium">{stat}</p>
                                <p className="text-2xl font-bold text-gray-900 mt-2">--</p>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-gray-100 pt-8">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <span className="text-gray-600">User registration #{1000 + i}</span>
                                    <span className="text-primary-600 text-sm">Just now</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
=======
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createSocket } from '../../services/socket';
import { getAdminSummary } from '../../services/admin.service';

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

const tabBtn = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: 10,
  border: '1px solid #ddd',
  background: '#7c3aed',
  color: '#fff',
  cursor: 'pointer',
  fontWeight: 700,
};

const card = {
  background: '#fff',
  border: '1px solid #eee',
  borderRadius: 12,
  padding: 16,
};

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [summary, setSummary] = useState(null);
  const [activities, setActivities] = useState([]);

  const socket = useMemo(() => createSocket(), []);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await getAdminSummary();
      setSummary(data);
      setActivities(data.recentActivities || []);
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    socket.on('activity:new', (evt) => {
      setActivities((prev) => {
        const next = [evt, ...prev];
        return next.slice(0, 10);
      });
    });

    return () => {
      socket.disconnect();
    };
  }, [socket]);

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      {error && (
        <div style={{ marginBottom: 12, padding: 12, background: '#fee2e2', borderRadius: 10, color: '#991b1b' }}>
          {error}
        </div>
      )}

      <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 14, padding: 18 }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, margin: 0 }}>Admin Overview</h2>
        <p style={{ margin: '6px 0 0', color: '#666' }}>Quick actions + summary of users, courses, feedback and activity</p>

        <div
          style={{
            display: 'grid',
            // ✅ responsive: auto-wrap buttons
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 14,
            marginTop: 16,
          }}
        >
          <button style={tabBtn} onClick={() => navigate('/admin/users')}>Manage Users</button>
          <button style={tabBtn} onClick={() => navigate('/admin/courses')}>Manage Courses</button>
          <button style={tabBtn} onClick={() => navigate('/admin/settings')}>Settings</button>
        </div>

        <div
          style={{
            display: 'grid',
            // ✅ responsive: auto-wrap cards
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 14,
            marginTop: 16,
          }}
        >
          <div style={card}>
            <div style={{ color: '#666', fontWeight: 600 }}>Total Users</div>
            <div style={{ fontSize: 26, fontWeight: 900, marginTop: 6 }}>
              {loading ? '--' : summary?.users?.total ?? '--'}
            </div>
            {!loading && summary?.users && (
              <div style={{ marginTop: 6, color: '#666', fontSize: 13 }}>
                Admins: {summary.users.admins} • Trainers: {summary.users.trainers} • Students: {summary.users.students}
              </div>
            )}
          </div>

          <div style={card}>
            <div style={{ color: '#666', fontWeight: 600 }}>Active Courses</div>
            <div style={{ fontSize: 26, fontWeight: 900, marginTop: 6 }}>
              {loading ? '--' : summary?.courses?.published ?? '--'}
            </div>
            {!loading && summary?.courses && (
              <div style={{ marginTop: 6, color: '#666', fontSize: 13 }}>
                Total courses: {summary.courses.total}
              </div>
            )}
          </div>

          <div style={card}>
            <div style={{ color: '#666', fontWeight: 600 }}>System Status</div>
            <div style={{ fontSize: 26, fontWeight: 900, marginTop: 6 }}>
              {loading ? '--' : summary?.systemStatus ?? 'Online'}
            </div>
            {!loading && summary?.feedbacks && (
              <div style={{ marginTop: 6, color: '#666', fontSize: 13 }}>
                Total feedbacks: {summary.feedbacks.total}
              </div>
            )}
          </div>
        </div>

        <div style={{ marginTop: 18, borderTop: '1px solid #f0f0f0', paddingTop: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Recent Activity</h3>
            <button
              onClick={load}
              style={{ padding: '8px 12px', borderRadius: 10, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}
            >
              Refresh
            </button>
          </div>

          <div style={{ marginTop: 12, display: 'grid', gap: 10 }}>
            {loading && <div style={{ color: '#666' }}>Loading...</div>}

            {!loading && activities.length === 0 && <div style={{ color: '#666' }}>No activity yet.</div>}

            {!loading && activities.map((a) => (
              <div
                key={a._id}
                style={{
                  background: '#f9fafb',
                  border: '1px solid #eee',
                  borderRadius: 12,
                  padding: 12,
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 10,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ fontWeight: 600 }}>
                  {a.action === 'LOGIN' ? 'Login' : a.action === 'LOGOUT' ? 'Logout' : 'Blocked login'} -{' '}
                  {a.userId?.name || a.meta?.name || a.meta?.email || 'User'}
                </div>
                <div style={{ color: '#7c3aed', fontWeight: 600 }}>{formatTime(a.createdAt)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
>>>>>>> admin_side
