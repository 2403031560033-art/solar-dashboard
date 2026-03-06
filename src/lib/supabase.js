// Simple localStorage-based authentication
const SESSION_KEY = "aalok_auth_session";
const USERS_KEY = "aalok_users";

const getStored = () => { 
  try { 
    return JSON.parse(localStorage.getItem(SESSION_KEY)); 
  } catch { 
    return null; 
  } 
};

const store = (s) => s ? localStorage.setItem(SESSION_KEY, JSON.stringify(s)) : localStorage.removeItem(SESSION_KEY);

const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || {};
  } catch {
    return {};
  }
};

const storeUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const supabase = {
  auth: {
    signUp: async ({ email, password }) => {
      const users = getUsers();
      if (users[email]) {
        return { data: null, error: { message: "User already exists" } };
      }
      
      const user = { 
        id: Date.now().toString(), 
        email, 
        created_at: new Date().toISOString() 
      };
      
      users[email] = { password, user };
      storeUsers(users);
      
      const session = { user, access_token: btoa(email + ":" + Date.now()) };
      store(session);
      
      return { data: { user, session }, error: null };
    },
    
    signIn: async ({ email, password }) => {
      const users = getUsers();
      const userData = users[email];
      
      if (!userData || userData.password !== password) {
        return { data: null, error: { message: "Invalid credentials" } };
      }
      
      const session = { user: userData.user, access_token: btoa(email + ":" + Date.now()) };
      store(session);
      
      return { data: { user: userData.user, session }, error: null };
    },
    
    signOut: async () => {
      store(null);
      return { error: null };
    },
    
    resetPassword: async (email) => {
      // Mock password reset - just log it
      console.log("Password reset requested for:", email);
      return { error: null };
    },
    
    getSession: () => {
      const s = getStored();
      if (!s) return null;
      return s;
    },
  },
};
