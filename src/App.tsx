import { Route, Routes } from 'react-router-dom';
import PremiumPortfolio from './components/premium/PremiumPortfolio';
import ProjectDetail from './pages/ProjectDetail';

const App = () => (
  <Routes>
    <Route path="/" element={<PremiumPortfolio />} />
    <Route path="/project/:slug" element={<ProjectDetail />} />
  </Routes>
);

export default App;
