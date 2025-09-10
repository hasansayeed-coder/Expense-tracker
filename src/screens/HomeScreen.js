import React, { useEffect, useState } from 'react';
import {useDeviceOrientation} from '@react-native-community/hooks';
import {getAllTransactions, netExpense} from '../utils/HelperFunctions'

const HomeScreen = ({reload , allCategories , navigation}) => {

    const [refreshing , setRefreshing] = useState(false) ; 
    const [categories , setCategories] = useState([]) ; 
    const [total , setTotal] = useState(0) ; 
    const [date , setDate] = useState(new Date())  ;

    const {portrait} = useDeviceOrientation() ; 


    const onRefresh = () => {
        setRefreshing(true) ;
        reload() ; 
        setRefreshing(false) ;
    }

    const handleDateFilter = (type , value) => {
        if(allCategories === null){
            setCategories(null) ; 
            return ;
        }

        let tempCategories = JSON.parse(JSON.stringify(allCategories)); 
        let filteredCategories = handleDateFilter(type , value , tempCategories) ; 

        let total = netExpense(filteredCategories) ; 

        filteredCategories = filteredCategories.map((item , index) => {
            item.percentage = Math.round((item.totalExpense / total) * 100) ; 
            return item ;
        }) ;

        setCategories(filteredCategories) ; 
        setTotal(total) ;
    }

    const handleCategoryPress = (value) => {
        let category = [value] ; 

        let transactions = getAllTransactions(category) ; 

        navigation.navigate('AllTransactionsScreen' , {
            transactions : transactions ,
        });
    };

    const handleButtonPress = () => {
        navigation.navigate('AddTransactionScreen' , {
            name : 'Add Transaction', 
            showFutureDates : false ,
        });
    };

    useEffect(() => {
        setDate(new Date()) ; 
        handleDateFilter('Month' , new Date()) ;
    } , [allCategories]);

    return (
        <div>
            
        </div>
    );
};

export default HomeScreen;