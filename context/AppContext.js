import React, { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [rides, setRides] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const registerUser = (user) => setUsers([...users, user]);

  const addRide = (ride) => setRides([...rides, ride]);

  const deleteUser = (email) => setUsers(users.filter(u => u.email !== email));

  return (
    <AppContext.Provider value={{
      users, rides, currentUser, setCurrentUser,
      registerUser, addRide, deleteUser
    }}>
      {children}
    </AppContext.Provider>
  );
};
