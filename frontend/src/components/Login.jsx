
import React,{useState} from "react";
import axios from "axios";

export default function Login({setToken}){
  const [username,setUsername]=useState("");
  const [password,setPassword]=useState("");

  const login=async()=>{
    try{
      const res=await axios.post("http://localhost:5000/users/login",{username,password});
      localStorage.setItem("token",res.data.token);
      setToken(res.data.token);
    }catch(e){
      alert(e.response.data);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="username" onChange={e=>setUsername(e.target.value)}/>
      <input type="password" placeholder="password" onChange={e=>setPassword(e.target.value)}/>
      <button onClick={login}>Login</button>
    </div>
  );
}
