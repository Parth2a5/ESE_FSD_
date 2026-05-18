import { useEffect, useMemo, useState } from 'react';
import { api, getErrorMessage } from './api.js';
import AuthPage from './components/AuthPage.jsx';
import EmployeeForm from './components/EmployeeForm.jsx';
import EmployeeList from './components/EmployeeList.jsx';
import RecommendationPage from './components/RecommendationPage.jsx';
import SearchFilter from './components/SearchFilter.jsx';
import StatsBar from './components/StatsBar.jsx';

const tabs = ['Employees', 'AI Recommendations'];

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });
  const [employees, setEmployees] = useState([]);
  const [filters, setFilters] = useState({ department: '', skill: '', minScore: '', minExperience: '' });
  const [activeTab, setActiveTab] = useState('Employees');
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchEmployees = async (query = filters) => {
    setLoading(true);
    try {
      const hasFilters = Object.values(query).some(Boolean);
      const endpoint = hasFilters ? '/employees/search' : '/employees';
      const response = await api.get(endpoint, { params: query });
      setEmployees(response.data.data);
      setStatus('');
    } catch (error) {
      setStatus(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchEmployees();
  }, [token]);

  const analytics = useMemo(() => {
    const count = employees.length;
    const averageScore = count
      ? Math.round(employees.reduce((sum, employee) => sum + employee.performanceScore, 0) / count)
      : 0;
    const topEmployee = employees[0]?.name || 'No data';
    const departments = new Set(employees.map((employee) => employee.department)).size;

    return { count, averageScore, topEmployee, departments };
  }, [employees]);

  const handleAuth = ({ token: nextToken, user: nextUser }) => {
    localStorage.setItem('token', nextToken);
    localStorage.setItem('user', JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setEmployees([]);
  };

  const handleSaved = () => {
    setEditingEmployee(null);
    fetchEmployees();
  };

  const handleSearch = (nextFilters) => {
    setFilters(nextFilters);
    fetchEmployees(nextFilters);
  };

  if (!token) {
    return <AuthPage onAuth={handleAuth} />;
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">HR Analytics Workspace</p>
          <h1>Employee Performance AI</h1>
        </div>
        <div className="user-panel">
          <span>{user?.name}</span>
          <button type="button" className="ghost-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <StatsBar analytics={analytics} />

      <nav className="tabs" aria-label="Main views">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={activeTab === tab ? 'active' : ''}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      {status && <div className="alert">{status}</div>}

      {activeTab === 'Employees' ? (
        <section className="workspace-grid">
          <EmployeeForm employee={editingEmployee} onSaved={handleSaved} onCancel={() => setEditingEmployee(null)} />
          <div className="list-panel">
            <SearchFilter filters={filters} onSearch={handleSearch} />
            <EmployeeList
              employees={employees}
              loading={loading}
              onEdit={setEditingEmployee}
              onDeleted={fetchEmployees}
              onError={setStatus}
            />
          </div>
        </section>
      ) : (
        <RecommendationPage employees={employees} />
      )}
    </main>
  );
}
