import { useState } from 'react';
import { api, getErrorMessage } from '../api.js';

const emptyForm = { name: '', email: '', password: '', role: 'hr' };

export default function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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
      <section className="auth-hero" aria-label="Application overview">
        <div className="brand-mark">AI</div>
        <div>
          <p className="auth-kicker">AI Driven Full Stack Development</p>
          <h1>Employee Performance Analytics</h1>
          <p>
            HR intelligence workspace for employee records, rankings, promotion signals, and training recommendations.
          </p>
        </div>

        <div className="auth-metrics" aria-label="Project modules">
          <div>
            <strong>MERN</strong>
            <span>Full stack</span>
          </div>
          <div>
            <strong>JWT</strong>
            <span>Protected APIs</span>
          </div>
          <div>
            <strong>AI</strong>
            <span>Recommendations</span>
          </div>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-panel-header">
          <p className="eyebrow">{mode === 'login' ? 'Welcome back' : 'Create HR access'}</p>
          <h2>{mode === 'login' ? 'Login to dashboard' : 'Create account'}</h2>
          <p className="muted">
            {mode === 'login'
              ? 'Use your HR/Admin account to continue.'
              : 'Register once, then manage employee analytics securely.'}
          </p>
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
              <div className="two-column">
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
              </div>
            </>
          )}

          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={updateField} placeholder="hr@example.com" required />
          </label>

          <label className="password-field">
            Password
            <span>
              <input
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={updateField}
                placeholder="Minimum 6 characters"
                minLength="6"
                required
              />
              <button type="button" onClick={() => setShowPassword((current) => !current)}>
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </span>
          </label>

          {error && <div className="alert">{error}</div>}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>

        <p className="auth-footnote">MongoDB Atlas, Express APIs, React UI, and AI recommendation flow are connected.</p>
      </section>
    </main>
  );
}
