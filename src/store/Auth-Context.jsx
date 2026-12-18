import { createContext, useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

// eslint-disable-next-line react-refresh/only-export-components
export const Auth_Context = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const notUser = onAuthStateChanged(auth, (currUser) => {
      setUser(currUser);
      setLoading(false);
    });
    return () => notUser();
  }, []);
  return (
    <Auth_Context.Provider value={{ user, loading }}>
      {children}
    </Auth_Context.Provider>
  );
};
