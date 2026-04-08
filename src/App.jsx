import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import UserProfile from './pages/UserProfile';
import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      <main className="content-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user/:id" element={<UserProfile />} />
        </Routes>
      </main>
      <footer className="main-footer">
        Digital User Directory &copy; 2026 | Built with JSONPlaceholder
      </footer>
    </div>
  );
}

export default App;
