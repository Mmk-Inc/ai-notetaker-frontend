import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import MainLayout from '@/layouts/MainLayout';
import Notes from '@/pages/Notes';

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Notes />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/transcribe" element={<div>Transcribe Page</div>} />
          </Routes>
        </MainLayout>
      </Router>
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
