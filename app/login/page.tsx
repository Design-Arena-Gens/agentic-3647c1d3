"use client";
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('owner@demo.local');
  const [password, setPassword] = useState('password');
  const [tenant, setTenant] = useState('demo-tenant');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch('/api/v1/auth/sign_in', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, tenant_id: tenant })
    });
    const json = await res.json();
    if (json?.token) {
      localStorage.setItem('token', json.token);
      localStorage.setItem('tenant_id', tenant);
      router.push('/');
    } else {
      alert('Login failed');
    }
    setLoading(false);
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-xl font-semibold mb-4">Sign In</h1>
      <form onSubmit={onSubmit} className="space-y-4 card p-4">
        <div>
          <div className="label mb-1">Tenant ID</div>
          <input className="input" value={tenant} onChange={e => setTenant(e.target.value)} />
        </div>
        <div>
          <div className="label mb-1">Email</div>
          <input className="input" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <div className="label mb-1">Password</div>
          <input type="password" className="input" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button className="btn-primary" disabled={loading}>
          {loading ? 'Signing in?' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
