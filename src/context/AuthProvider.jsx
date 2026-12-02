import { useState } from "react";
import { AuthContext } from "./AuthContext";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function login(username, password) {

    //Example login check
    if (username !== "Brandon" || password !== "password123") {
        throw new Error("Incorrect username or password");
    }
    
    setUser({ username });
}

function logout(){
    setUser(null);
}
  return (
    <AuthContext.Provider 
    value={{ 
        user, 
        isAuthenticated: user !== null,
        login, 
        logout,
    }}
    >
      {children}
    </AuthContext.Provider>
  );
}