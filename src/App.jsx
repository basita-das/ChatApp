import React, { useState, useEffect } from "react";
import Chatlist from "./components/Chatlist.jsx";
import Chatbox from "./components/Chatbox.jsx";
import Navlinks from "./components/Navlinks.jsx";
import SearchModal from "./components/SearchModal.jsx";
import Register from "./components/Register.jsx";
import Login from "./components/Login.jsx";
import { auth } from "./firebase/firebase.js";

const App = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUser(currentUser); // check the user is logged in or not, if logged in then set the user state to the current user
    }

    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user); // listen for changes in the authentication state and update the user state accordingly
    });

    return () => unsubscribe(); // when the screen is closed, the listener is removed
  }, []);
  return (
    <div>
      {user ? (
        <div className="flex lg:flex-row flex-col items-start w-[100%]">
          <Navlinks />
          <Chatlist setSelectedUser={setSelectedUser} />
          <Chatbox selectedUser={selectedUser} />
        </div>
      ) : (
        <div>
          {isLogin ? (
            <Login isLogin={isLogin} setIsLogin={setIsLogin} />
          ) : (
            <Register isLogin={isLogin} setIsLogin={setIsLogin} />
          )}
        </div>
      )}
    </div>
  );
};

export default App;
