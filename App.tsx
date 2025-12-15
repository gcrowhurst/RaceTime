import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAppStore } from './store';
import { isMobileDevice } from './lib/utils';

// Pages
import LandingPage from './pages/LandingPage';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentJoin from './pages/StudentJoin';
import SessionLobby from './pages/SessionLobby';
import RacingActivity from './pages/RacingActivity';
import SessionResults from './pages/SessionResults';

function App() {
  const { setIsMobile } = useAppStore();
  
  useEffect(() => {
    // Set device type
    setIsMobile(isMobileDevice());
    
    // Handle window resize
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setIsMobile]);
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/join" element={<StudentJoin />} />
        <Route path="/lobby/:sessionCode" element={<SessionLobby />} />
        <Route path="/race/:sessionCode" element={<RacingActivity />} />
        <Route path="/results/:sessionCode" element={<SessionResults />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
