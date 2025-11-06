import { useEffect, useState } from "react";

export default function StateList() {
  const [states, setStates] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:8080/api/states")
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        setStates(data);
        setError(null);
      })
      .catch(error => {
        console.error("Error fetching states:", error);
        setError("Failed to connect to the server. Please make sure the backend is running on port 8080.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mb-4"></div>
          <p className="text-gray-600 text-lg">Loading states...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[400px] p-5">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md w-full">
          <h3 className="text-red-800 font-bold text-xl mb-2">Connection Error</h3>
          <p className="text-red-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (states.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <p className="text-gray-600 text-lg">No states found in the database.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-5">
      {states.map(state => (
        <div key={state.id} className="bg-white border border-gray-200 p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
          <img src={state.image} alt={state.name} className="w-full h-48 object-cover rounded-lg mb-4"/>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{state.name}</h2>
          <p className="text-gray-600 leading-relaxed">{state.description}</p>
        </div>
      ))}
    </div>
  );
}
