export default function About() {
  const states = [
    'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Jammu and Kashmir'
  ];
  return (
    <section className="max-w-5xl mx-auto px-4">
      <h2 className="text-4xl font-extrabold text-orange-800">About Culture Map India</h2>
      <p className="mt-4 text-lg md:text-xl text-gray-700">
        Culture Map India is a curated guide to the country’s regions—bringing together places, arts, festivals and food.
        Use it to plan your next trip, learn regional culture, or simply enjoy India’s diversity visually.
      </p>
      <div className="mt-8 space-y-6">
        {states.map((s, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow border p-5">
            <h3 className="text-2xl font-bold text-orange-800">{s}</h3>
            <p className="text-gray-700 mt-2">
              {s} offers a unique blend of history, geography and traditions. Explore popular tourist places, discover
              famed music and dance forms, attend seasonal festivals, and taste authentic dishes that define {s}.
            </p>
          </div>
        ))}
      </div>
      <p className="mt-10 text-gray-700 text-lg">
        Technology stack: React, React Router, Tailwind CSS, and Spring Boot. Data currently uses a curated mock service
        and can be backed by a database or external APIs.
      </p>
    </section>
  );
}


