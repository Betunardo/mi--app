import { Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import UserDetail from './pages/UserDetail';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <Link to="/" className="app__brand">
          User directory
        </Link>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users/:id" element={<UserDetail />} />
      </Routes>
    </div>
  );
}

export default App;
