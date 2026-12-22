import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Register = () => {
  const [name, setName] = useState('');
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
              Create an account
            </h1>
            <p className="text-[15px] text-ink-muted mt-1">
              Register to manage and track R&amp;D equipment.
            </p>
          </div>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <Input
              id="name"
              label="Full name"
              type="text"
              placeholder="Alex Rivera"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />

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
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
            />

            {error && <div className="alert-error">{error}</div>}

            <Button type="submit" variant="primary" fullWidth className="mt-2">
              Create account
            </Button>
          </form>

          <p className="text-sm text-ink-muted text-center mt-6">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-brand font-medium hover:text-brand-hover hover:underline"
            >
              Sign in
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
};

export default Register;
