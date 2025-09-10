import { useDeviceOrientation } from '@react-native-community/hooks';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import ExportToExcel from '../utils/ExportToExcel';
import { Alert, Touchable, TouchableOpacity } from 'react-native';
import { all } from 'axios';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {primaryColor} from '../utils/GlobalStyle'


const AllTransactionsScreen = ({route , navigation , allTransactions , deleteTransaction}) => {

    const [transactions , setTransactions] = useState([]) ; 
    const [tempTransactions , setTempTransactions] = useState([]) ; 
    const [isLoading , setIsLoading] = useState(false) ; 
    const [dateAndType , setdateAndType] = useState([]) ; 
    const [modalItem , setModalItem] = useState(null) ; 
    const [date , setDate] = useState(new Date()) ;
    

    const {landscape} = useDeviceOrientation() ;

    const hideModal = () => {
        setModalItem(null) ;
    }

    const handleDateFilter = (type , value) => {
        setdateAndType([type , value]) ; 

        switch (type){
            case 'Day' : 
                setTransactions(
                    tempTransactions.filter(item => new Date(item.transactionDate).toLocaleDateString() === value.toLocaleDateString(),)
                );
                break ;
            case 'Month' : 
                setTransactions(
                    tempTransactions.filter(item => {
                        let date = new Date(item.transactionDate) ; 
                        return (
                            date.getMonth() === value.getMonth() && date.getFullYear() === value.getFullYear()
                        );
                    }),
                );
                break ;
            
            case 'Year' : 
                setTransactions(
                    tempTransactions.filter(item => new Date(item.transactionDate).getFullYear() === value ,)
                )
                break ;
        }
    }

    const sortTransactions = property =>{ 
        const sortedData = [...transactions].sort(
            (a , b) => b[property] - a[property] , 
        )

        setTransactions(sortedData) ; 
    }

    const handleExport = async() => {
        setIsLoading(true) ; 

        let data = JSON.parse(JSON.stringify(transactions)) ; 
        for(let item of data){
            item.date = moment(new Date(item.transactionDate)).format('DD-MMM-YYYY') ;

            if(item.note.trim() === '')item.note = 'null' ; 
            item.category = item.categoryName ; 

            delete item.transactionDate ; 
            delete item.id ; 
            delete item.color ; 
            delete item.remind  ;
            delete item.categoryId ; 
            delete item.categoryName ;
        }

        await ExportToExcel(dateAndType[0] , dateAndType[1] , data) ;
        setIsLoading(false) ;
    };

    const handleDelete = async transaction => {
        setIsLoading(true) ; 

        const isDeleted = await deleteTransaction(
            transaction.categoryId , 
            transaction.id ,
        ) ; 


        if(isDeleted){
            setTransactions(transactions.filter(item => item.id !== transaction.id)) ;
        }else{
            Alert.alert('Error!' , 'Problem deleting transaction. Please try again later.' , [
                {text : 'Ok'}
            ] , {cancelable : true })
        }

        setModalItem(null) ; 
        setIsLoading(false) ; 
    }

    const handleUpdate =  transaction => {
        setModalItem(null) ; 
        navigation.navigate('AddTransactionScreen' , {
            name : 'Add Transaction' , 
            transaction : transaction ,
            showFutureDates : false ,
        })
    }

    const showDialog = () => {
        if(transactions.length < 1){
            Alert.alert('Error!' , 'No Data Found' , [{text : 'Cancel'}]) ; 
            return ;
        }

        let dateValue = dateAndType[1] ; 
        if(dateAndType[0] === 'Day')dateValue = dateValue.toLocaleDateString() ; 
        else if(dateAndType[0] === 'Year')dateValue = 'year' + dateValue ; 
        else {
            dateValue = moment(dateValue).format('MMMM, YYYY') ; 
        }

        Alert.alert('COnfirmation!' , 'Export date of ' + dateValue , [
            {text : 'Cancel'} ,
            {text : 'Ok' , onPress : ()=> handleExport()} ,
        ]);
    };

    useEffect(() => {
        if(route.params === undefined)setTempTransactions(allTransactions) ; 
        else{
            setTransactions(route.params.transactions) ;
        }
    } , [route.params === undefined ? allTransactions : transactions]) ;

    useEffect(() => {
        handleDateFilter('Month' , new Date()) ;
    } , [tempTransactions]) ;

    useEffect(()=>{
        navigation.setOptions({
            headerRight : ()=> {
                <TouchableOpacity onPress={() => showDialog()}>
                    <Icon name='file-export-outline' size={30} color={primaryColor}/>
                </TouchableOpacity>
            }
        })
    } , [transactions]) ;

    return (
        <div>
            
        </div>
    );
};

export default AllTransactionsScreen;