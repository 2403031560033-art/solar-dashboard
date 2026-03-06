import { useState, useEffect, createContext, useContext } from "react";
import { supabase } from "../lib/supabase";

export const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined); // undefined = loading
  
  useEffect(() => {
    const s = supabase.auth.getSession();
    setUser(s?.user ?? null);
  }, []);

  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signIn({ email, password });
    if (error) {
      throw new Error(error.message);
    }
    setUser(data.user);
    return data;
  };
  
  const signUp = async (email, password) => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) {
      throw new Error(error.message);
    }
    if (data?.user) setUser(data.user);
    return data;
  };
  
  const signOut = async () => { 
    await supabase.auth.signOut(); 
    setUser(null); 
  };

  return <AuthCtx.Provider value={{ user, signIn, signUp, signOut }}>{children}</AuthCtx.Provider>;
}
