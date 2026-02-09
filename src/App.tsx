import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomeMap from './pages/HomeMap';
import Sources from './pages/Sources';
import Privacy from './pages/Privacy';
import './index.css';
import './i18n/i18n';

function App() {
  return (
    <Router basename="/">
      <Routes>
        <Route path="/" element={<HomeMap />} />
        <Route path="/sources" element={<Sources />} />
        <Route path="/privacy" element={<Privacy />} />
      </Routes>
    </Router>
  );
}

export default App;
