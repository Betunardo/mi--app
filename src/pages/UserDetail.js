import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import './UserDetail.css';

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadUser() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );
        if (res.status === 404) {
          if (!cancelled) setError('User not found.');
          return;
        }
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const data = await res.json();
        if (!cancelled) setUser(data);
      } catch (e) {
        if (!cancelled) setError(e.message || 'Could not load user.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    if (id) loadUser();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <main className="user-detail">
      <Link to="/" className="user-detail__back">
        ← Back to users
      </Link>

      {loading && (
        <p className="user-detail__status" role="status">
          Loading…
        </p>
      )}

      {error && !loading && (
        <p className="user-detail__error" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && user && (
        <article className="user-detail__card">
          <h1 className="user-detail__title">{user.name}</h1>
          <dl className="user-detail__meta">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${user.email}`}>{user.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{user.phone}</dd>
            </div>
            <div>
              <dt>Website</dt>
              <dd>
                <a
                  href={`https://${user.website}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {user.website}
                </a>
              </dd>
            </div>
            <div>
              <dt>Company</dt>
              <dd>{user.company?.name}</dd>
            </div>
            <div>
              <dt>City</dt>
              <dd>{user.address?.city}</dd>
            </div>
          </dl>
        </article>
      )}
    </main>
  );
}
