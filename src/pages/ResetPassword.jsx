import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContent } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import "../styles/reset.css"

const ResetPassword = ()=>{

    const {backendUrl} = useContext(AppContent);
    axios.defaults.withCredentials=true;

    const navigate = useNavigate();
    const [email , setEmail] = useState('')
    const [newPassword, setNewPassword]= useState();
    const [isEmailSent, setIsEmailSent] = useState('')
    const [otp, setOtp] = useState(0)
    const [isOtpSubmited, setIsOtpSubmited] = useState(false)

    const inputRefs = React.useRef([]);
    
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

     const onSubmitEmail = async(e)=>{
        e.preventDefault();
        try {
            const { data} = await axios.post(backendUrl + '/api/auth/send-reset-otp',{email})
            data.success ? toast.success(data.message) : toast.error(data.message)
            data.success && setIsEmailSent(true)
        } catch (error) {
            toast.error(error.message);
        }
     }

     const onSubmitOtp = async (e) => {
        e.preventDefault();
        const otpArray = inputRefs.current.map(e=>e.value)
        setOtp(otpArray.join(''))
        setIsOtpSubmited(true)
        
     }

     const onSubmitNewPassword= async (e) => {
        e.preventDefault()
        try {
            const {data} = await axios.post(backendUrl + '/api/auth/reset-password',{email,otp,newPassword})
            data.success ? toast.success(data.message) :toast.error(data.message)
            data.success && navigate('/login')

        } catch (error) {
            toast.error(error.message)
        }
        
     }




    return (
        <div>
 
       {!isEmailSent && 

           <form onSubmit={onSubmitEmail} >
            <h1>Reset Password</h1>
            <h3>Enter the 6-digit code sent to your email id.</h3>
            <div>
                <input type="email" placeholder="Email id"
                value={email} onChange={(e)=>setEmail(e.target.value) } required/>
                <button>submit</button>
            </div>
           </form>}

           {/* otp input form */}

           {!isOtpSubmited && isEmailSent &&

           <form onSubmit={onSubmitOtp} className="add-product-container"  onPaste={handlePaste}>
            <h1>Reset Password OTP</h1>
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
        <button className="btn-inp">Submit </button>
        </form>}

       {/* enter email id */}

{isOtpSubmited && isEmailSent &&

       <form onSubmit={onSubmitNewPassword} >
            <h1>New Password</h1>
            <h3>Enter the new password below</h3>
            <div>
                <input type="password" placeholder="Password"
                value={newPassword} onChange={(e)=>setNewPassword(e.target.value) } required/>
                <button>submit</button>
            </div>
           </form>}
       

        </div>
    )
}
export default ResetPassword;