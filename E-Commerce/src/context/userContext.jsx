import { createContext, useEffect, useState } from "react";

export let userContext = createContext();

export function UserContextProvider(props) {
  let [isLogin, setLogin] = useState(localStorage.getItem("userToken"));
  // during refresh , isLogin = 'userToken' is constant

  useEffect(() => {
    if (localStorage.getItem("userToken") !== null) {
      setLogin(localStorage.getItem("userToken"));
    }
  }, []);

  return (
    <userContext.Provider value={{ isLogin, setLogin }}>
      {props.children}
    </userContext.Provider>
  );
}
