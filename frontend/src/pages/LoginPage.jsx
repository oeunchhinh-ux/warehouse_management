import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const roleMap = [
  { value: 'super_admin', label: 'Super admin', desc: 'Full access — warehouse, accounts & settings' },
  { value: 'warehouse', label: 'Warehouse manager', desc: 'Inventory, purchases, expiry & alerts' },
  { value: 'accounts', label: 'Accounts', desc: 'Supplier, stock-out & internal billing' }
];

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('super_admin');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please fill in both email and password.');
      return;
    }

    setLoading(true);
    const result = await onLogin({ email, password, role });
    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message || 'Unable to login.');
    }
  }

  return (
    <div className="login-shell">
      <div className="login-card">
        <div className="login-logo">StockFlow</div>
        <h1>Welcome back</h1>
        <p className="login-subtitle">Sign in to access your dashboard</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={submit}>
          <label>
            Email address
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@company.com" />
          </label>
          <label>
            Password
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Enter your password" />
          </label>

          <div className="role-selector">
            {roleMap.map((option) => (
              <button
                type="button"
                key={option.value}
                className={role === option.value ? 'role-pill selected' : 'role-pill'}
                onClick={() => setRole(option.value)}
              >
                <div>
                  <strong>{option.label}</strong>
                  <div className="role-desc">{option.desc}</div>
                </div>
              </button>
            ))}
          </div>

          <button className="button button-primary button-block" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in →'}
          </button>
        </form>
        <button className="button button-ghost" onClick={() => navigate('/')}>
          ← Back to site
        </button>
        <div className="demo-hint">
          <strong>Demo credentials</strong>
          <p>Any email & password works — just pick a role above. Try all three to see different dashboards.</p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
