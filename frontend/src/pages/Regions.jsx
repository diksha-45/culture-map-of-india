import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

function Spinner() {
  return (
    <div className="flex justify-center items-center py-16">
      <div className="animate-spin h-10 w-10 rounded-full border-4 border-orange-600 border-t-transparent" />
    </div>
  );
}

function StateCard({ state }) {
  const thumbs = (state.touristPlaces || []).slice(0, 3);
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow hover:shadow-xl transition p-4">
      <img src={state.image} alt={state.name} className="w-full h-40 object-cover rounded-md" />
      <h3 className="mt-3 text-xl font-bold text-gray-800">{state.name}</h3>
      <p className="text-gray-600 mt-1">{state.description}</p>
      {thumbs.length > 0 && (
        <div className="mt-3 grid grid-cols-3 gap-2">
          {thumbs.map((p, i) => (
            <img key={i} src={p.image} alt={p.name} className="h-16 w-full object-cover rounded" />
          ))}
        </div>
      )}
      <Link to={`/state/${state.id}`} className="inline-block mt-3 px-4 py-2 rounded bg-orange-600 text-white hover:bg-orange-700 transition-all duration-200 hover:scale-105 shadow-md hover:shadow-lg">Explore More</Link>
    </div>
  );
}

export default function Regions() {
  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');

  useEffect(() => {
    fetch('http://localhost:8080/api/states')
      .then(res => res.json())
      .then(data => setStates(data))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return states;
    return states.filter(s => s.name.toLowerCase().includes(term));
  }, [states, q]);

  if (loading) return <Spinner />;

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-orange-800">Regions</h2>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search state..." className="border rounded px-3 py-2 w-56" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filtered.map(s => <StateCard key={s.id} state={s} />)}
      </div>
    </section>
  );
}


