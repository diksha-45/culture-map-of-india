import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function Section({ title, items }) {
  if (!items || items.length === 0) return null;
  return (
    <div>
      <h3 className="text-2xl font-bold text-orange-800 mb-3">{title}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {items.map((it, idx) => (
          <div key={idx} className="bg-white p-4 rounded-lg shadow border">
            <img src={it.image} alt={it.name} className="w-full h-32 object-cover rounded" />
            <h4 className="mt-2 font-semibold">{it.name}</h4>
            <p className="text-gray-600 text-sm">{it.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function StateDetails() {
  const { idOrSlug } = useParams();
  const [stateData, setStateData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:8080/api/states/${idOrSlug}`)
      .then(res => res.json())
      .then(data => setStateData(data))
      .finally(() => setLoading(false));
  }, [idOrSlug]);

  if (loading) return (
    <div className="flex justify-center items-center py-16">
      <div className="animate-spin h-10 w-10 rounded-full border-4 border-orange-600 border-t-transparent" />
    </div>
  );

  if (!stateData) return <p className="text-center">State not found.</p>;

  return (
    <section className="space-y-10">
      <div className="flex flex-col md:flex-row gap-6">
        <img src={stateData.image} alt={stateData.name} className="w-full md:w-1/2 h-64 object-cover rounded-lg shadow" />
        <div>
          <h2 className="text-4xl font-extrabold text-orange-800">{stateData.name}</h2>
          <p className="mt-3 text-gray-700">{stateData.description}</p>
        </div>
      </div>

      <Section title="Popular Tourist Places" items={stateData.touristPlaces} />
      <Section title="Famous Music/Dance" items={stateData.arts} />
      <Section title="Famous Festivals" items={stateData.festivals} />
      <Section title="Traditional Food" items={stateData.foods} />
    </section>
  );
}


