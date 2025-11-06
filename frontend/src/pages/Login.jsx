import { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/regions';
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('Please fill all fields'); return; }
    setError(null);
    try {
      const res = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      login(data.user, data.token);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="min-h-[70vh] grid place-items-center">
      <div className="relative w-full max-w-lg">
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 blur opacity-30 animate-pulse" />
        <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h2 className="text-3xl font-extrabold text-orange-800 mb-6 text-center">Welcome back</h2>
          <form onSubmit={submit} className="space-y-4">
            <input type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition" />
            <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition" />
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <button className="w-full py-3 rounded bg-orange-600 text-white font-semibold hover:bg-orange-700 active:scale-[0.99] transition-all duration-200 shadow-md hover:shadow-lg">Login</button>
            <p className="text-sm text-gray-600 text-center">No account? <Link to="/signup" className="text-orange-700 hover:underline">Sign up</Link></p>
          </form>
        </div>
      </div>
    </section>
  );
}


