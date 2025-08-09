import axios from "axios";
import React, { useContext,useEffect } from "react";
import { AppContent } from "../context/AppContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "../styles/verifyEmail.css";

const EmailVerify = ()=>{

    axios.defaults.withCredentials= true;
    
    
    const {backendUrl,isLoggedin, userData, getUserData} = useContext(AppContent);
    const inputRefs = React.useRef([]);

    const navigate = useNavigate();

    const handleInput= (e,index)=>{
        if(e.target.value.length >0 && index < inputRefs.current.length - 1){
            inputRefs.current[index+1].focus();
        } 
    }

    const handleKeyDown = (e,index)=>{
        if(e.key === 'Backspace' && e.target.value === '' && index>0){
            inputRefs.current[index-1].focus();
        }
    }

    const handlePaste =(e)=>{
        const paste = e.clipboardData.getData('text');
        const pasteArray = paste.split('');
       pasteArray.forEach((char,index)=>{
                if(inputRefs.current[index]){
                    inputRefs.current[index].value = char;
                }
            });
    }

    const onSubmitHandler = async(e)=>{
        try {
            e.preventDefault();
            const otpArray = inputRefs.current.map(e=>e.value)
            const otp = otpArray.join('')

            const {data} = await axios.post(backendUrl + '/api/auth/verify-account',{otp})
            if(data.success){
                toast.success(data.message)
                getUserData();
                return navigate('/');
            }else{
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    }

    useEffect(()=>{
        isLoggedin && userData && userData.isAccountVerified && navigate('/');
    },[isLoggedin,userData])


return (
  <div className="add-product-container">
        <h2>Verify your email</h2>
     <form onSubmit={onSubmitHandler} onPaste={handlePaste}>
       <h3> Enter the 6-digit code sent to your email id</h3>
      <div className="otp" >
           {Array(6).fill(0).map((_,index)=>(
              <input
             ref={e=>inputRefs.current[index] = e}
             onKeyDown={(e)=>{handleKeyDown(e,index)}}
             onInput={e=> handleInput(e,index)}
               type="text" maxLength={1} key={index} required
              className="inp" />))}
     </div>
        <button className="btn-inp">Verify </button>
        </form>
        
       </div>

           
       
    )
}
export default EmailVerify;