

import moment from 'moment';
import React, { useEffect, useState } from 'react';

const AddTransactionScreen = ({navigation , route , categories , addTransaction , updateTransaction}) => {

    const showFutureDates = route.params.showFutureDates ; 

    const oldTransaction = route.params.transaction ;
    let initialState = {
        amount : 0 , 
        note : '' , 
        transactionDate : new Date().getTime() ,
        remind : false ,
    }

    const today = new Date() ; 
    let yesterday = new Date() ; 
    let tomorrow = new Date(); 

    yesterday.setDate(today.getDate() - 1) ;
    tomorrow.setDate(today.getDate() + 1) ;

    const [payload , setPayload] = useState(initialState) ; 
    const [categoryId , setCategoryId] = useState(null) ;
    const [isLoading , setIsLoading] = useState(false) ; 
    const [errMsg , setErrMsg] = useState('') ; 
    const [selectedDate , setSelectedDate] = useState(new Date()) ; 
    const [showDatePicker , setShowDatePicker] = useState(false) ;

    const prepopulateDataForUpdate = () => {
        setCategoryId(oldTransaction.categoryId) ; 
        setSelectedDate(new Date(oldTransaction.transactionDate)) ; 
        setPayload({
            ...payload , 
            amount : oldTransaction.amount ,
            note : oldTransaction.note ,
            transactionDate : oldTransaction.transactionDate ,
        });
    };

    const handleChange = (key , value) => {
        setPayload({
            ...payload , 
            [key] : value ,
        })
    } ;

    const dateToString = (date) => {
        return moment(date).format('DD/MM') ;
    }

    const handleSelectDate = inDate => {
        setShowDatePicker(false) ; 
        setSelectedDate(inDate) ; 
        setPayload({
            ...payload , 
                transactionDate : inDate.getTime()
        })
    }

    const isSelectedDateVisible = () => {
        if(showFutureDates)return (
            selectedDate.toLocaleDateString() !== yesterday.toLocaleDateString() && 
            selectedDate.toLocaleDateString() !== tomorrow.toLocaleDateString()
        )

        return (
            selectedDate.toLocaleDateString() !== today.toLocaleDateString() && selectedDate.toLocaleDateString() !== yesterday.toLocaleDateString() && selectedDate.toLocaleDateString() !== tomorrow.toLocaleDateString()
        );
    };

    const handleSubmit = async() => {
        setIsLoading(true) ; 

        if(validate() === false){
            setIsLoading(false) ; 
            return ;
        }

        let payloadToSend = {...payload} ; 
        if(showFutureDates)payloadToSend.remind = true ; 

        let isSuccessful ; 
        if(oldTransaction !== undefined){
            isSuccessful = await updateTransaction(
                payloadToSend , 
                categoryId , 
                oldTransaction.id ,)
        }else{
            isSuccessful = await addTransaction(payloadToSend , categoryId) ;
        }


        if(isSuccessful){
            setCategoryId(null) ; 
            setPayload(initialState) ; 
            setErrMsg('') ;
            setIsLoading(false) ;
            navigation.goBack() ;
        }else{
            setErrMsg('Error adding/updating transaction. Please try again later') ;
            setIsLoading(false) ;
        }
    }

    const validate = () => {
        if(payload.amount <= 0){
            setErrMsg('Amount must be greater than 0') ; 
            return false ;
        }

        if(isNaN(payload.amount)){
            setErrMsg('Amount must be a number') ; 
            return false ;
        }

        if(categoryId === null){
            setErrMsg('Please select the category') ; 
            return false ;
        }

        return true ;
    } ; 

    useEffect(() => {
        if(oldTransaction !== undefined)prepopulateDataForUpdate() 
    } , [])

    return (
        <div>
            
        </div>
    );
};

export default AddTransactionScreen;