import React from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';


const DatePicker = ({handleSelectDate , showFutureDates}) => {


    const onChange = (event , selectedDate) => {
        const currentDate = selectedDate || new Date() ; 
        handleSelectDate(currentDate) ;
    }

    let minDate = new Date(1900 , 1 , 1) ; 
    let maxDate = new Date(2050 , 1 , 1) ; 

    if(showFutureDates){
        minDate = new Date() ; 
    }else{
        maxDate = new Date() ;
    }


    return (
        <DateTimePicker
            testID='dateTimePicker' value={new Date()} mode = "date" display='calender' minimumDate={minDate} maximumDate={maxDate} onChange={onChange}
        />
    );
};

export default DatePicker;