import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Cities from './pages/Cities';
import Weather from './pages/Weather';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to="/cities" replace />} />
          <Route path="/cities" element={<Cities />} />
          <Route path="/weather/:cityId" element={<Weather />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
