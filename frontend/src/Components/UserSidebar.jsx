import { useAuth } from '../context/AuthContext';

export default function UserSidebar() {
  const { user, logout, sidebarOpen, setSidebarOpen } = useAuth();
  return (
    <div className={`fixed top-0 right-0 h-full w-72 bg-white shadow-2xl border-l transform transition-transform duration-300 z-40 ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="p-4 border-b flex items-center justify-between">
        <h3 className="font-bold text-lg">Your Profile</h3>
        <button onClick={()=>setSidebarOpen(false)} className="text-gray-500 hover:text-gray-800">✕</button>
      </div>
      <div className="p-4 space-y-3">
        {user ? (
          <>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-blue-600 text-white grid place-items-center text-xl">
                {user.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <div>
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
            </div>
            <button onClick={logout} className="w-full mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition">Logout</button>
          </>
        ) : (
          <p className="text-gray-600">You are not logged in.</p>
        )}
      </div>
    </div>
  );
}


