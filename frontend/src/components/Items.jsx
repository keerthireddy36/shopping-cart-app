
import React,{useEffect,useState} from "react";
import axios from "axios";

export default function Items({token,setToken}){
  const [items,setItems]=useState([]);

  useEffect(()=>{
    axios.get("http://localhost:5000/items").then(res=>setItems(res.data));
  },[]);

  const add=(id)=>{
    axios.post("http://localhost:5000/carts",{itemId:id},{headers:{Authorization:token}});
  };

  const checkout=()=>{
    axios.post("http://localhost:5000/orders",{}, {headers:{Authorization:token}})
    .then(()=>alert("Order successful"));
  };

  const logout=()=>{
    axios.post("http://localhost:5000/users/logout",{}, {headers:{Authorization:token}})
    .then(()=>{
      localStorage.removeItem("token");
      setToken(null);
    });
  };

  return (
    <div>
      <button onClick={checkout}>Checkout</button>
      <button onClick={logout}>Logout</button>
      <h3>Items</h3>
      {items.map(i=>(
        <div key={i._id} onClick={()=>add(i._id)} style={{cursor:"pointer"}}>
          {i.name}
        </div>
      ))}
    </div>
  );
}
