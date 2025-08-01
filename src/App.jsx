

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import './App.css';

import Homepage from './Components/Homepage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
       
        
        {/* Add more routes here if needed */}
      </Routes>
    </Router>
  );
}

export default App;
