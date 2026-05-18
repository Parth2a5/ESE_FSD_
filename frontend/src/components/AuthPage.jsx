import { useState } from 'react';
import { api, getErrorMessage } from '../api.js';

const emptyForm = { name: '', email: '', password: '', role: 'hr' };

export default function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = mode === 'signup' ? form : { email: form.email, password: form.password };
      const response = await api.post(`/auth/${mode}`, payload);
      onAuth(response.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-layout">
      <section className="auth-panel">
        <div>
          <p className="eyebrow">AI Driven Full Stack Development</p>
          <h1>Employee Performance Analytics</h1>
          <p className="muted">Secure HR dashboard for performance tracking, ranking, and AI-based recommendations.</p>
        </div>

        <div className="mode-switch">
          <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>
            Login
          </button>
          <button type="button" className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>
            Signup
          </button>
        </div>

        <form className="form-stack" onSubmit={submit}>
          {mode === 'signup' && (
            <>
              <label>
                Name
                <input name="name" value={form.name} onChange={updateField} placeholder="HR Admin" required />
              </label>
              <label>
                Role
                <select name="role" value={form.role} onChange={updateField}>
                  <option value="hr">HR</option>
                  <option value="admin">Admin</option>
                </select>
              </label>
            </>
          )}

          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={updateField} placeholder="hr@example.com" required />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={updateField}
              placeholder="Minimum 6 characters"
              minLength="6"
              required
            />
          </label>

          {error && <div className="alert">{error}</div>}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>
      </section>
    </main>
  );
}
