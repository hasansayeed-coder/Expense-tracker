import React, { useEffect, useState } from 'react';
import { deleteService, getService, postService, putService } from '../utils/Api';
import {Alert} from 'react-native' ; 
import {eliminateReminders, getAllTransactions, handleCategories} from '../utils/HelperFunctions'
import { View } from 'react-native';
import Loading from '../components/Loading';
import {createDrawerNavigator} from '@react-navigation/drawer';
import CustomerSidebar from '../components/CustomSidebar' ;
import HomeStack from './HomeStack' ;
import CategoryScreen from '../screens/CategoryScreen';
import TransactionStack from './TransactionStack';
import ReminderStack from './ReminderStack' ;
import ChartScreen from '../screens/ChartScreen'

const Drawer = createDrawerNavigator() ;

const AppStack = ({token , handleToken}) => {

    const [loading , setLoading] = useState(false);
    const [categories , setCategories] = useState([]) ; 
    const [transactions , setTransactions] = useState([]) ; 
    const [reminders , setReminders] = useState([]) ; 

    const fetchAllCategories = async() => {
        setLoading(true) ; 
        let allData = await getService('CATEGORIES_API' , token) ; 

        if(allData === null){
            setCategories(null) ; 
            Alert.alert('Session Expired!!!' , "Your session has expired. You will be signed out immediately. Please login again" , [
                {text : 'Ok' , 
                    onPress : handleToken(null) ,
                },
            ],{cancelable : true} ,
        ) ;
        return ;
    }

    allData = handleCategories(allData) ;
    let tempTransactions = getAllTransactions(allData) ; 
    let data = eliminateReminders(data) ; 
    setCategories(data) ;
    setTransactions(tempTransactions.filter(item => item.remind === false)) ;
    setRemainders(tempTransactions.filter(item => item.remind == true)) ; 
    setLoading(false) ;
    }

    const addCategory = async(category) => {
        const data = await postService('CATEGORIES_API' , token , category) ;
        if(data !== null){
            fetchAllCategories() ; 
            return true ;
        }

        return false ;
    }
    const updateCategory = async(category) => {
        const res = await putService('CATEGORIES_API' , token , category , category.id) ; 

        if(res !== null){
            fetchAllCategories() ; 
            return true ; 
        }

        return false ;
    }

    const addTransaction = async(transaction , categoryId) => {
        const data = await postService('TRANSACTIONS_API' , token , transaction , categoryId) ;

        if(data !== null){
            fetchAllCategories()  ;
            return true ;
        }
        return false; 
    }

    const deleteTransaction = async(categoryId , transactionId) => {
        const res = await deleteService(
            'TRANSACTIONS_API' ,
            token , categoryId , transactionId
        ) ;

        if(res !== null){
            fetchAllCategories() ; 
            return true ;
        }

        return false ;
    }

    const updateTransaction = async(transaction , categoryId , transactionId) => {
        const res = await putService('TRANSACTIONS_API' , token , transaction , categoryId , transactionId) ; 


        if(res !== null){
            fetchAllCategories() ;
            return true ;
        }

        return false ;
    }

    useEffect(() => {
        fetchAllCategories() ;
    } , [])

    if(loading){
        return (
            <View style={{flex : 1 , justifyContent : 'center' , alignItems : 'center'}}>
                <Loading message='Fetching Data' />
            </View>
        )
    }

    return (
        <Drawer.Navigator initialRouteName='HomeStack' drawerContent={props => (
            <CustomerSidebar handleToken={handleToken} {...props} />
        )}>
            <Drawer.Screen name='HomeStack' options={{headerShown : false}}>
                {props => (
                    <HomeStack
                        reload={fetchAllCategories}
                        handleToken={handleToken}
                        categories={categories}
                        addCategory={addCategory}
                        updateCategory={updateCategory}
                        deleteCategory={deleteCategory} 
                        addTransaction={addTransaction}
                        deleteTransaction={deleteTransaction}
                        updateTransaction={updateTransaction}
                    />
                )}
            </Drawer.Screen>
            <Drawer.Screen name='Categories'>
                {props => (
                    <CategoryScreen
                        categories={categories}
                        addCategory={addCategory}
                        updateCategory={updateCategory}
                        deleteCategory={deleteCategory} 
                    />
                )}
            </Drawer.Screen>
            <Drawer.Screen name='AllTransactions' options={{headerShown : false}}>
                {props => (
                    <TransactionStack
                        categories={categories}
                        allTransactions={transactions}
                        updateTransaction={updateTransaction}
                        deleteTransaction={deleteTransaction}
                    />
                )}
            </Drawer.Screen>
            <Drawer.Screen name='ReminderStack' options={{headerShown : false}}>
                {props => (
                    <ReminderStack
                        categories={categories}
                        reminders={reminders}
                        addTransaction={addTransaction}
                        updateTransaction={updateTransaction}
                        deleteTransaction={deleteTransaction}
                    />
                )}
            </Drawer.Screen>
            <Drawer.Screen name='Charts' >
                {props => (
                    <ChartScreen
                        categories={categories}
                        transactions={transactions}
                    />
                )}
            </Drawer.Screen>
        </Drawer.Navigator>
    );
};

export default AppStack;