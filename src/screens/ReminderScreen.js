import React, { useEffect, useState } from 'react';
import { Alert } from 'react-native';

const ReminderScreen = ({reminders , deleteTransaction , updateTransaction}) => {

    const [reminderItem , setReminderItem] = useState(null) ; 
    const [isLoading , setIsLoading] = useState(false) ; 
    const [data , setData] = useState([]) ;

    const handleReminder = () => {
        const sortedReminders = [...reminders].sort(
            (a , b) => a['transactionDate'] - b['transactionDate'] ,
        ) ;

        setData(sortedReminders) ;

        let presentDayReminders = reminders.filter(item => new Date(item.transactionDate).toLocaleDateString() === new Date().toLocaleTimeString(), 
    ) ; 

    if(presentDayReminders.length > 0)setReminderItem(presentDayReminders[0]) ;

    } ;

    const handleReminderClick = async (text) => {
        if(text === 'Pay'){
            await handleUpdate() ;
        }
        else if(text === 'Decline'){
            await handleDelete(reminderItem) ;
        }

        setReminderItem(null) ;
    }

    const handleDelete = async (transaction) => {
        setIsLoading(true) ;

        const isDeleted = await deleteTransaction(
            transaction.categoryId , 
            transaction.id ,
        ) ;

        if(!isDeleted){
            Alert.alert('Unsuccessful!' , 'Error deleting transaction. Please try again later' , [
                {
                    text : 'Ok'
                } , 
            ] , {cancelable : true})
        }

        setIsLoading(false) ;
    }

    const  handleUpdate = async () => {
        setIsLoading(true) ; 
        let transaction = {...reminderItem} ; 
        transaction.remind = false ; 

        const isUpdated = await updateTransaction(
            transaction , transaction.categoryId , transaction.id
        ) ; 

        if(!isUpdated){
            console.log('Error updating transaction') ; 
        }

        setIsLoading(false) ;
    }

    useEffect(() => {
        handleReminder() ; 
    } , [reminders]) ;

    return (
        <div>
            
        </div>
    );
};

export default ReminderScreen;