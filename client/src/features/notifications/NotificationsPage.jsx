// US-16: See my in-app notifications (created by US-17 events).
import React, { useEffect, useState } from 'react';
import { api, formatTime } from '../../api';
import { Bar } from '../../components/Skeleton';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/notifications')
      .then((data) => setNotifications(data.notifications))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="page page-narrow">
      <h1><span className="yellow-marker">Notifications</span></h1>
      <p className="subtitle" style={{ marginBottom: 18 }}>Requests, answers and completed trips</p>

      {loading && (
        <div className="loading-blur" role="status" aria-label="Loading notifications">
          {[0, 1, 2].map((i) => (
            <div key={i} className="card">
              <p style={{ margin: 0 }}><Bar width={i === 1 ? '70%' : '90%'} /></p>
              <p className="meta"><Bar width={90} /></p>
            </div>
          ))}
        </div>
      )}
      {error && <p className="error">{error}</p>}
      {!loading && !error && notifications.length === 0 && (
        <div className="card empty">No notifications yet.</div>
      )}

      {notifications.map((notification) => (
        <div key={notification.id} className="card">
          <p style={{ margin: 0 }}>{notification.message}</p>
          <p className="meta" style={{ fontSize: 13 }}>{formatTime(notification.createdAt)}</p>
        </div>
      ))}

      <button className="btn soon" disabled>Mark all as read</button>    </main>
  );
}
