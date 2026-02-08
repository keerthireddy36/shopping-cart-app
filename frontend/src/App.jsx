
import React, { useState } from "react";
import Login from "./components/Login";
import Items from "./components/Items";

export default function App(){
  const [token,setToken]=useState(localStorage.getItem("token"));
  return token ? <Items token={token} setToken={setToken}/> : <Login setToken={setToken}/>;
}
