import { useState } from "react";

// Mock de usuario global para que la app funcione sin login real aún
const MOCK_USER = {
  id: "current-user-123",
  name: "Leo Messi",
  email: "leo@intermiami.com",
  photoUrl:
    "https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=100&auto=format&fit=crop",
};

export const useAuth = () => {
  const [user, setUser] = useState(MOCK_USER);

  return {
    user,
    isAuthenticated: !!user,
    mockLogin: () => setUser(MOCK_USER),
    mockLogout: () => setUser(null as any),
  };
};
