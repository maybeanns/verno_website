import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './sections/LandingPage';
import Dashboard from './sections/Dashboard';

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
