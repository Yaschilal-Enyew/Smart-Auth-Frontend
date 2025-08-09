import React, { useContext } from "react";
import "../styles/header.css"
import { AppContent } from "../context/AppContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Header = ()=>{

       axios.defaults.withCredentials=true;
       const {userData, isLoggedin, backendUrl,setIsLoggedin,setUserData} = useContext(AppContent);
       const navigate = useNavigate();

const sendVerificationOtp = async () => {
  try {
      axios.defaults.withCredentials=true;
      const {data} = await axios.post(backendUrl + '/api/auth/send-verify-otp');

      if(data.success){
        navigate('/email-verify');
        toast.success(data.message);
      }else{
        toast.error(data.message);
      }
   }catch (error) {
      toast.error(error.message);
      }
  }

const logout = async () => {

       axios.defaults.withCredentials=true;
  try {
    const { data } = await axios.post(backendUrl + '/api/auth/logout', {}, { withCredentials: true });

    if (data.success) {
      setIsLoggedin(false);
      setUserData(false);
      toast.success('You have been logged out successfully');
      navigate('/');
    } else {
      toast.error(data.message);
    }

  } catch (error) {
    toast.error(error.response?.data?.message || error.message);
  }
}

return (
        <div className="header">
            <h1  className="text-3xl font-bold"> Hello <span className="hero-title" >{userData ? userData.name : "Developers"}</span>!</h1>
            <h2>Welcome to our App</h2>
            { (isLoggedin && !userData.isAccountVerified) && <h4 style={{cursor:"pointer"}} onClick={sendVerificationOtp} > Verify your email </h4> }
            <p>Let's start with a building software tour
                and we will have you up and running. this time! for digital technology it's me Yaschilal  </p>
                {userData && <button className="logout-button" onClick={logout} >Logout</button>}
        </div>
    )
}
export default Header;