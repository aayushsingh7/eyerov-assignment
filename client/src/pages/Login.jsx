import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-surface-muted">
      <div className="w-full max-w-[420px]">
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

            <Button type="submit" variant="primary" fullWidth className="mt-2">
              Sign in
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
