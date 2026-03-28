import UserList from './UserList';

const SAMPLE_USERS = [
  { id: 1, name: 'Ana García' },
  { id: 2, name: 'Bruno López' },
  { id: 3, name: 'Carla Méndez' },
  { id: 4, name: 'Diego Ruiz' },
];

function App() {
  return (
    <div>
      <h1>Hello Seba</h1>
      <p>Tech Interview OK - Prueba 1.1</p>
      <UserList users={SAMPLE_USERS} />
    </div>
  );
}

export default App;
