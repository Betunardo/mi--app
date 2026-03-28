import { useMemo, useState } from 'react';
import './UserList.css';

export default function UserList({ users = [] }) {
  const [nameFilter, setNameFilter] = useState('');

  const filteredUsers = useMemo(() => {
    const q = nameFilter.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.name.toLowerCase().includes(q));
  }, [users, nameFilter]);

  return (
    <section className="user-list" aria-labelledby="user-list-heading">
      <h2 id="user-list-heading" className="user-list__title">
        Users
      </h2>

      <div className="user-list__toolbar">
        <label htmlFor="user-filter" className="user-list__label">
          Filter by name
        </label>
        <input
          id="user-filter"
          type="search"
          className="user-list__input"
          placeholder="Type to filter…"
          value={nameFilter}
          onChange={(e) => setNameFilter(e.target.value)}
          autoComplete="off"
        />
      </div>

      {filteredUsers.length === 0 ? (
        <p className="user-list__empty" role="status">
          {users.length === 0
            ? 'No users to show.'
            : 'No users match that filter.'}
        </p>
      ) : (
        <ul className="user-list__items">
          {filteredUsers.map((user) => (
            <li key={user.id} className="user-list__item">
              {user.name}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
