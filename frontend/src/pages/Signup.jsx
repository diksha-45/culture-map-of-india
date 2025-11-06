import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) { setError('Please fill all fields'); return; }
    setError(null);
    try {
      const res = await fetch('http://localhost:8080/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Signup failed');
      // after signup, log in using same creds
      const res2 = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: form.email, password: form.password })
      });
      const data2 = await res2.json();
      if (!res2.ok) throw new Error(data2.error || 'Login failed');
      login(data2.user, data2.token);
      navigate('/regions', { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="min-h-[70vh] grid place-items-center">
      <div className="relative w-full max-w-lg">
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-green-500 via-teal-500 to-cyan-500 blur opacity-30 animate-pulse" />
        <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-3xl font-extrabold text-green-700 mb-6 text-center">Create your account</h2>
          <form onSubmit={submit} className="space-y-4">
            <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 transition" />
            <input type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 transition" />
            <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 transition" />
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <button className="w-full py-3 rounded bg-green-600 text-white font-semibold hover:bg-green-700 active:scale-[0.99] transition">Create account</button>
            <p className="text-sm text-gray-600 text-center">Have an account? <Link to="/login" className="text-orange-700 hover:underline">Login</Link></p>
          </form>
        </div>
      </div>
    </section>
  );
}


