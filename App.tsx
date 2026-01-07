import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import CalendarPage from './pages/Calendar';

// Placeholder for missing pages
const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex items-center justify-center h-[60vh] text-center px-6">
    <div>
      <h1 className="font-serif text-3xl text-primary font-bold mb-2">{title}</h1>
      <p className="text-gray-500">Esta página está em construção.</p>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/blog" element={<PlaceholderPage title="Blog do Vicariato" />} />
          <Route path="/admin" element={<PlaceholderPage title="Área Administrativa" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;