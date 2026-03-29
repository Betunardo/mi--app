import { useNavigate } from 'react-router-dom';
import './UserCard.css';

export default function UserCard({ user }) {
  const navigate = useNavigate();
  const go = () => navigate(`/users/${user.id}`);

  return (
    <article className="user-card" onClick={go}>
      <h3 className="user-card__name">{user.name}</h3>
      <p className="user-card__email">{user.email}</p>
      <button
        type="button"
        className="user-card__action"
        onClick={(e) => {
          e.stopPropagation();
          go();
        }}
      >
        View profile
      </button>
    </article>
  );
}
