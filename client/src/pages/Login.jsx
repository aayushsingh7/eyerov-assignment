import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../api/auth';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);
    try {
      const user = await loginUser({ email: email.trim(), password });
      console.log(user)
      navigate('/');
    } catch (err) {
      setError(err.message || 'Could not reach the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-surface-muted">
      <div className="w-full max-w-[420px]">
        <div className="flex items-center justify-center gap-2.5 mb-6">
          <span className="w-8 h-8 rounded-lg bg-brand text-white inline-flex items-center justify-center text-sm font-bold tracking-tight">
            ER
          </span>
          <span className="text-lg font-bold tracking-tight text-ink">
            EyeROV Equipment Tracker
          </span>
        </div>

        <section className="card p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-ink">
              Welcome back
            </h1>
            <p className="text-[15px] text-ink-muted mt-1">
              Sign in to access the equipment dashboard.
            </p>
          </div>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <Input
              id="email"
              label="Email address"
              type="email"
              placeholder="you@eyerov.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />

            <Input
              id="password"
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />

            {error && <div className="alert-error">{error}</div>}

            <Button
              type="submit"
              variant="primary"
              fullWidth
              className="mt-2"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          <p className="text-sm text-ink-muted text-center mt-6">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="text-brand font-medium hover:text-brand-hover hover:underline"
            >
              Register
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
};

export default Login;
