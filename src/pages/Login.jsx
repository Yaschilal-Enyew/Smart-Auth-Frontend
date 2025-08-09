import {  useNavigate } from "react-router-dom";
import "../styles/addProduct.css";
import { useContext, useState } from "react";
import { AppContent } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";



 const Login = () => {

  const navigate = useNavigate();

 const {backendUrl,setIsLoggedin, getUserData} = useContext(AppContent);

  const [state, setState] = useState('Login');
  const [name, setName] = useState("");
    const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 
  const onSubmitHandler = async(e)=>{
    try{
      axios.defaults.withCredentials = true
      e.preventDefault();

      if(state === 'Sign Up'){
       const {data} = await axios.post(backendUrl + '/api/auth/register', {name,email ,password})
     
        if(data.success){
      setIsLoggedin(true)
      getUserData();
      navigate('/')
       }else{
          toast.error(data.message)

        }
      }else{
        const {data} = await axios.post(backendUrl + '/api/auth/login', {email ,password})
     
        if(data.success){
      setIsLoggedin(true)
      getUserData();
      navigate('/')
       }else{
          toast.error(data.message)

        }
      }


    }catch(error){
console.error("Login error:", error.response?.data || error.message);
    }
  }

  return (
    <div>
     

       <div className="add-product-container">
      <h2>{state === 'Sign Up' ? 'Create Account' : 'Login'}</h2>
      <form className="add-product-form" onSubmit={onSubmitHandler}>
        {state === 'Sign Up' && (
           <input
          name="fullname"
          onChange={e=> setName(e.target.value)}
          value={name}
          placeholder="Full Name" required />
      
        )}
       
        <input
          name="email"
          onChange={e=> setEmail(e.target.value)}
          value={email}
         placeholder="Email"  required />
        <input
          name="password"
          onChange={e=> setPassword(e.target.value)}
          value={password}
          placeholder="Password" required />
        <button type="submit">{state}</button>
        
       
      {state ==='Sign Up' ? (
        <h6>Already have an account {'     '} <span onClick={()=>{setState('Login')}} >Login here</span></h6>
      ) : (    <div> <p onClick={()=>{navigate('/reset-password')}} > Forgot password?</p>
         <h6>Don't have an account {" "} <span onClick={()=>{setState('Sign Up')}}>Sign Up here</span></h6></div>   
      )}
      </form>
    </div>
    </div>
   
  );
};

export default Login;