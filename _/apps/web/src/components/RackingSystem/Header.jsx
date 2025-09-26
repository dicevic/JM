export default function Header({ currentUser, userLoading }) {
  return (
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-3xl font-bold text-gray-900">
        Racking Management System
      </h1>
      <div className="flex items-center gap-4">
        {!userLoading && (
          <>
            {currentUser ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">
                  Welcome, <strong>{currentUser.email}</strong>
                </span>
                <a
                  href="/admin"
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
                >
                  Admin Panel
                </a>
                <a
                  href="/account/logout"
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                >
                  Sign Out
                </a>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">Not signed in</span>
                <a
                  href="/account/signin"
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
                >
                  Admin Login
                </a>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
