import { template } from '@babel/core';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import MonthYearPicker from './MonthYearPicker' ;
import DatePicker from './DatePicker' ;
import { View } from 'react-native-web';

const DateTypeSelection = ({date , sendDateToHome}) => {

    const options = ['Day' , 'Month' , 'Year'] ; 
    const [selectedDate , setSelectedDate] = useState(date) ; 
    const [showPicker , setShowPicker] = useState(false) ;
    const [selectedOption , setSelectedOption] = useState('Month') ; 
    const [selectedValue , setSelectedValue] = useState(moment(date).format('MMM, YYYY') ,
    ) ;

    const handleSelectOption = (index) => {
        const presentDate = new Date() ;
        setSelectedDate(presentDate) ;
        const text = options[index] ;
        setSelectedOption(text) ;

        if(text === 'Day')setSelectedValue(presentDate.toDateString()) ; 
        else if(text === 'Year')setSelectedValue(presentDate.getFullYear()) ; 
        else{
            setSelectedValue(moment(presentDate).format('MMM, YYYY')) ; 
        }
        if(text === 'Year')sendDateToHome(text , presentDate.getFullYear()) ; 
        else{
            sendDateToHome(text , presentDate) ;
        }
    }

    const handleDateValue = (date) => {
        setShowPicker(false) ;
        setSelectedDate(date)  ;

        if(selectedOption === 'Day')setSelectedDate(date.toDateString()) ;
        else{
            setSelectedValue(moment(date).format('MMMM, YYYY')) ;
        }

        sendDateToHome(selectedOption , date) ;
    }; 

    const handleNavigation = (type) => {
        let tempDate = selectedDate ; 

        if(selectedOption === 'Day'){
            if(type === 'Prev')tempDate.setDate(tempDate.getDate() - 1) ; 

            else{
                tempDate.setDate(tempDate.getDate() + 1) ;
            }

            setSelectedValue(template.toDateString()) ; 
            setSelectedDate(tempDate.toDateString()) ; 
            sendDateToHome(selectedOption , tempDate) ;
        }
        else if(selectedOption === 'Month'){
            if(type === 'Prev')tempDate.setMonth(tempDate.getMonth() - 1) ; 
            else tempDate.setMonth(tempDate.getMonth() + 1) ;

            setSelectedDate(moment(tempDate).format('MMMM, YYYY')) ;
            setSelectedDate(tempDate) ;
            sendDateToHome(selectedOption , tempDate) ;
        }else{
            if(type === 'Prev')tempDate.setMonth(tempDate.getMonth() - 12) ;
            else tempDate.setMonth(tempDate.getMonth() + 12) ;

            setSelectedValue(tempDate.getFullYear()) ; 
            setSelectedDate(tempDate) ; 
            sendDateToHome(selectedOption , tempDate.getFullYear()) ;
        }
    };

    const pickerTypeDisplay = () => {
        if(selectedOption === 'Month'){
            return <MonthYearPicker  handleSelectDate={handleDateValue}/>
        }

        if(selectedOption === 'Day'){
            return (<DatePicker 
            handleSelectDate={handleDateValue}
            showFutureDates={false}/>);
        }
    };


    useEffect(() => {
        setSelectedDate(date) ; 
        setSelectedValue(moment(date).format('MMMM, YYYY')) ; 
    } , [date]) ;

    

    return (
        <View style={styles.container}>
            <View style={styles.options}>
                {options.map((option , index) => (
                    <Text key={index} style={[styles.optionText , selectedOption === option && styles.active]}
                    onPress={() => handleSelectOption(index)}>
                        {option}
                    </Text>
                ))}
            </View>
            <View>
                <Text style={styles.navigationButtons} onPress={()=> handleNavigation('Prev')}>
                    {'<'}
                </Text>
                {selectedOption === 'Year' ? (
                    <Text style={styles.selectedText}>
                        {selectedValue}
                    </Text>
                ) : (
                    <Text styles={[styles.selectedText , {borderBottomWidth : 1}]}
                    onPress={() => setShowPicker(true)}>
                        {selectedValue}
                    </Text>
                )}
                {selectedDate.toLocaleDateString() === new Date().toLocaleDateString() ? (
                    <Text style={[styles.navigationButtons , {color : '#b8b3b1'}]}>
                        {'>'}
                    </Text>
                ) : (
                    <Text style={styles.navigationButtons} onPress={()=> {handleNavigation('Next')}}>
                        {'>'}
                    </Text>
                )}
            </View>
            <View>{showPicker && pickerTypeDisplay()}</View>
        </View>
    );
};

const styles = StyleSheet.create({
    container : {
        flexGrow : 2 , 
        paddingHorizontal : 10 ,
        paddingTop : 10 , 
        justifyContent : 'space-between' ,
    } , 
    options : {
        flexDirection : 'row' , 
        justifyContent : 'space-between' , 
        marginBottom : 5
    } , 
    optionText : {
        color : textColor , 
        fontSize : 16 ,
    } , 
    active : {
        color : primaryColor , 
        fontWeight : 'bold' , 
        borderBottomColor : primaryColor , 
        borderBottomWidth : 2 ,
    } , 
    selected : {
        flexDirection : 'row' , 
        justifyContent : 'space-between' , 
        alignContent : 'center' , 
        alignItems : 'center' ,
    } , 
    selectedText : {
        color : textColor ,
    } , 
    navigationButtons : {
        color : textColor , 
        paddingHorizontal : 10 , 
        fontSize : 18 ,
    }
})

export default DateTypeSelection;