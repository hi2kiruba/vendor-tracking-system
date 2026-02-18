import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CandidateList from './pages/CandidateList';
import CandidateDetail from './pages/CandidateDetail';
import AddEditCandidate from './pages/AddEditCandidate';
import FollowUpToday from './pages/FollowUpToday';
import Layout from './layout/Layout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="candidates" element={<CandidateList />} />
          <Route path="candidates/:id" element={<CandidateDetail />} />
          <Route path="candidates/new" element={<AddEditCandidate />} />
          <Route path="candidates/:id/edit" element={<AddEditCandidate />} />
          <Route path="followups" element={<FollowUpToday />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
