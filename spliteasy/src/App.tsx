import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { HomePage } from '@/pages/HomePage';
import { GroupPage } from '@/pages/GroupPage';
import { SummaryPage } from '@/pages/SummaryPage';

export function App() {
  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/group/:id" element={<GroupPage />} />
          <Route path="/group/:id/summary" element={<SummaryPage />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}
