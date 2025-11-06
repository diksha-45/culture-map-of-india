import { Link } from 'react-router-dom';

const gallery = [
  { src: 'https://images.unsplash.com/photo-1587486913049-53fc8c2f1f85?auto=format&fit=crop&w=800&q=80', city: 'Taj Mahal, Agra' },
  { src: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80', city: 'Kerala Backwaters' },
  { src: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80', city: 'Jaipur, Rajasthan' },
  { src: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80', city: 'Goa Beaches' },
  { src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80', city: 'Manali, Himachal' },
  { src: 'https://images.unsplash.com/photo-1610557892470-5d6c5f7955da?auto=format&fit=crop&w=800&q=80', city: 'Golden Temple, Amritsar' },
  { src: 'https://images.unsplash.com/photo-1545127398-14699f92334d?auto=format&fit=crop&w=800&q=80', city: 'Srinagar, Kashmir' },
  { src: 'https://images.unsplash.com/photo-1579514695885-756c8f5b52ff?auto=format&fit=crop&w=800&q=80', city: 'Madurai Temple' }
];

export default function Home() {
  return (
    <section className="text-center">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-50 via-white to-green-50 border">
        <div className="absolute -top-20 -right-20 h-72 w-72 bg-orange-200/40 rounded-full blur-2xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 bg-orange-200/40 rounded-full blur-2xl" />
        <div className="relative py-16 md:py-24 px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-orange-800 drop-shadow-sm">
            Explore India's Cultural Tapestry
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-700">
            Discover 29 vibrant states — places, arts, festivals, and food.
          </p>
          <Link to="/regions" className="inline-block mt-8 px-7 py-3 rounded-md bg-orange-600 text-white hover:bg-orange-700 shadow-lg transition">
            Explore Regions
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mt-10">
        {gallery.map((item, idx) => (
          <div key={idx} className="group rounded-xl overflow-hidden shadow-md border bg-white">
            <img src={item.src} alt={item.city} className="h-32 w-full object-cover group-hover:scale-110 transition-transform duration-300" loading="lazy" />
            <p className="text-xs text-center py-2 text-gray-700 font-medium">{item.city}</p>
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto mt-16 text-left px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-orange-800 mb-4">Why explore Culture Map India?</h2>
        <p className="text-lg md:text-xl text-gray-700">
          From majestic palaces to misty hill stations, from soulful classical arts to festive street parades,
          India’s cultural canvas is vast and vibrant. Browse regions, discover iconic places, and dive into food,
          festivals, and arts—all in one place.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="p-5 bg-white rounded-xl shadow border">
            <h3 className="text-xl font-bold text-orange-800">Tourist Highlights</h3>
            <p className="text-gray-700 mt-2">See must‑visit places with photos and quick descriptions.</p>
          </div>
          <div className="p-5 bg-white rounded-xl shadow border">
            <h3 className="text-xl font-bold text-orange-800">Arts & Festivals</h3>
            <p className="text-gray-700 mt-2">Catch the rhythm of regional dance, music and annual celebrations.</p>
          </div>
          <div className="p-5 bg-white rounded-xl shadow border">
            <h3 className="text-xl font-bold text-orange-800">Traditional Food</h3>
            <p className="text-gray-700 mt-2">Explore signature dishes that narrate local stories.</p>
          </div>
        </div>
      </div>
    </section>
  );
}


