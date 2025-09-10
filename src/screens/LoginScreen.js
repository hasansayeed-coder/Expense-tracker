import React, { useState } from 'react';
import postService from '../utils/Api'  ;

const LoginScreen = ({navigation , handleToken}) => {

    let initialState = {email : '' , password : ''} ;
    const [data , setData] = useState(initialState) ; 
    const [errMsg , setErrMsg] = useState('') ;
    const [isLoading , setIsLoading] = useState(false) ; 

    const handleChange = (key , value) =>{
        setData({...data , [key] : value}) ;
    }

    const handleSubmit = async() => {
        setIsLoading(true) ; 

        if(data.email.trim() == '' || data.password.trim() == ''){
            setErrMsg('All the fields are necessary') ; 
            setIsLoading(false) ; 
            return ;
        }

        const res = await postService('LOGIN_API' , '' , data) ; 
        if(res.token !== undefined){
            setData(initialState) ; 
            setIsLoading(false) ; 
            handleToken('Bearer '.concat(res.token )) ; 
        }else{
            if(res !== 'Network Error')setErrMsg("Invalid Credentials") ; 
            else {
                setErrMsg('You are not connected to the internet') ; 
            }

            setIsLoading(false) ;
        }
    }
 
    return (
        <div>
            
        </div>
    );
};

export default LoginScreen;