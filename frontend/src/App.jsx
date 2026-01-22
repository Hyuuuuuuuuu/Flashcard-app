import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StudySession from './components/StudySession';
import CardList from './components/CardList';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StudySession />} />
        <Route path="/list" element={<CardList />} />
      </Routes>
    </Router>
  );
}

export default App;