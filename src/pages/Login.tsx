// Add these imports to your App.tsx or router file
import Login from '@/pages/Login';
import Signup from '@/pages/Signup';

// Add these routes to your router configuration
// If using React Router v6:

import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Your existing routes */}
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/soil-analysis" element={<SoilAnalysis />} />
        <Route path="/plant-health" element={<PlantHealth />} />
        {/* ... other routes ... */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;