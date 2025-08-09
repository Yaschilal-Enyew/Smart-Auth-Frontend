import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const AppContent = createContext();



export const AppContextProvider = (props)=>{


    axios.defaults.withCredentials = true;

    const backendUrl = process.env.REACT_APP_BACKEND_URL;
    const [isLoggedin, setIsLoggedin] = useState(false);
    const [userData, setUserData] = useState(false);

    const getAuthStatus = async () => {
        try {
            const {data} = await axios.get(backendUrl + '/api/auth/is-auth' );
            if(data.success){
                setIsLoggedin(true)
                setTimeout(()=>{
                getUserData();
                },100);
                
            }
            
        } catch (error) {
            toast.error(error.message)
        }
        
    }

    const getUserData = async () => {
        try {
        const { data } = await axios.get(backendUrl + '/api/user/data', { withCredentials: true });
            data.success ? setUserData(data.userData) : toast.error(data.message)
        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(()=>{
        getAuthStatus();
    },[]);

const value={
    backendUrl,
    isLoggedin, setIsLoggedin,
    userData, setUserData,
    getUserData
}
    return (
        <AppContent.Provider value={value}>
            {props.children}
        </AppContent.Provider>
    )
}


