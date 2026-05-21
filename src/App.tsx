import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import WorkspacePage from './pages/WorkspacePage';
import PricingPage from './pages/PricingPage';
import HistoryPage from './pages/HistoryPage';
import CreditDashboardPage from './pages/CreditDashboardPage';
import NoticePage from './pages/NoticePage';
import PrivacyPage from './pages/legal/PrivacyPage';
import TermsPage from './pages/legal/TermsPage';
import FilePolicyPage from './pages/legal/FilePolicyPage';
import CopyrightPage from './pages/legal/CopyrightPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/workspace" element={<WorkspacePage />} />
        <Route path="/workspace/:tab" element={<WorkspacePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/credits" element={<CreditDashboardPage />} />
        <Route path="/notice" element={<NoticePage />} />
        <Route path="/legal/privacy" element={<PrivacyPage />} />
        <Route path="/legal/terms" element={<TermsPage />} />
        <Route path="/legal/files" element={<FilePolicyPage />} />
        <Route path="/legal/copyright" element={<CopyrightPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
