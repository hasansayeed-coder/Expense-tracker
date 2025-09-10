import { useDeviceOrientation } from '@react-native-community/hooks';
import React, { useEffect, useState } from 'react';
import {lastNMonthsExpenses, monthlyExpensesOfLastYear} from '../utils/HelperFunctions'
import { View } from 'react-native-web';
import Loading from '../components/Loading'

const ChartScreen = ({transactions}) => {


    const [isBarChart , setIsBarChart] = useState(false) ; 
    const [chartWidth , setChartWidth] = useState() ; 
    const [chartHeight , setChartHeight] = useState() ;
    const [monthlyExpenses , setMonthlyExpenses] = useState(null) ; 
    const [numberOfMonths , setNumberOfMonths] = useState(12) ; 
    const [months , setMonths] = useState([]) ; 
    const [expenses , setExpenses] = useState([]) ;

    const {landscape} = useDeviceOrientation() ;

    const dataForCharts = {
        labels : months , 
        datasets : [
            {
                data : expenses ,
            },
        ],
    };

    useEffect(() => {
        const allExpenses = monthlyExpensesOfLastYear(transactions) ;
        setMonthlyExpenses(allExpenses) ;
    } , [transactions]) ;

    useEffect(() => {
        if(monthlyExpenses === null) return ; 
        const response = lastNMonthsExpenses(monthlyExpenses , numberOfMonths) ;


        setMonths(response.months) ; 
        setExpenses(response.expenses) ; 
    } , [monthlyExpenses , numberOfMonths]) ; 

    useEffect(() => {
        setChartWidth(landscape ? windowHeight - 20 : windowHeight - 10) ; 
        setChartHeight(landscape ? 280 : 250) ;
    } , [landscape]) ;
    
    if(months.length < 1){
        return (
        <View style={{flex : 1 , alignItems : 'center' , justifyContent : 'center'}}>
            <Loading />
        </View>
        )
    }

    return (
        <div>
            
        </div>
    );
};

export default ChartScreen;