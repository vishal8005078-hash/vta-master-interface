import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import PreLoader from './components/PreLoader';
import ExamEngine from './pages/ExamEngine';
import About from './pages/About';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <Router>
      {loading ? (
        <PreLoader onComplete={() => setLoading(false)} />
      ) : (
        <Layout>
          <Routes>
            <Route path="/" element={<ExamEngine />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Layout>
      )}
    </Router>
  );
}

export default App;
