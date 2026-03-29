import { useEffect, useMemo, useState } from 'react';
import UserCard from '../components/UserCard';
import '../UserList.css';
import './Home.css';

const USERS_API = 'https://jsonplaceholder.typicode.com/users';

export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nameFilter, setNameFilter] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadUsers() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(USERS_API);
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const data = await res.json();
        if (!cancelled) setUsers(data);
      } catch (e) {
        if (!cancelled) setError(e.message || 'Could not load users.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadUsers();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredUsers = useMemo(() => {
    const q = nameFilter.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.name.toLowerCase().includes(q));
  }, [users, nameFilter]);

  return (
    <main className="home">
      <section className="user-list" aria-labelledby="user-list-heading">
        <h1 id="user-list-heading" className="user-list__title">
          Users
        </h1>

        <div className="user-list__toolbar">
          <label htmlFor="user-filter" className="user-list__label">
            Filter by name
          </label>
          <input
            id="user-filter"
            type="search"
            className="user-list__input"
            placeholder="Search by name…"
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            autoComplete="off"
          />
        </div>

        {loading && (
          <p className="home__status" role="status">
            Loading users…
          </p>
        )}

        {error && !loading && (
          <p className="home__error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && filteredUsers.length === 0 && (
          <p className="user-list__empty" role="status">
            {users.length === 0
              ? 'No users to show.'
              : 'No users match that filter.'}
          </p>
        )}

        {!loading && !error && filteredUsers.length > 0 && (
          <ul className="home__grid">
            {filteredUsers.map((user) => (
              <li key={user.id} className="home__grid-item">
                <UserCard user={user} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
