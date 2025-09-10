import React, { useState } from 'react';

const SignupScreen = ({navigation}) => {

    const initialState = {
        firstName : '' , 
        lastName : '' , 
        email : '' , 
        password : '' , 
        confirmPassword :  ''
    }

    const [data , setData] = useState(initialState) ; 
    const [errMsg , setErrMsg] = useState('') ; 
    const [isLoading , setIsLoading] = useState(false) ; 

    const handleChange = (key , value) => {
        setData({...data , [key]  : value}) ;
    }

    const handleSubmit = async() => {
        setIsLoading(true) ; 

        if(validate() == false){
            setIsLoading(false) ; 
            return ;
        }
    }

    const validate = () => {
        if(data.firstName.trim().length === 0 || data.lastName.trim() === 0 || data.email.trim().length === 0){
            setErrMsg("All the fields ae mandatory") ; 
            return false;
        }

        let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;

        if(req.test(data.email) === false){
            setErrMsg('Incorrect email address') ; 
            return false; 
        }

        if(data.password.length < 6){
            setErrMsg('Password must be of at least 6 characters') ; 
            return false ; 
        }

        if(data.password !== data.confirmPassword){
            setErrMsg('Password must match') ; 
            return false ;
        }

        return true ;
    }


    return (
        <div>
            
        </div>
    );
};

export default SignupScreen;