import React, { useState } from 'react';
import MonthPicker from 'react-native-month-year-picker';


const MonthYearPicker = ({handleSelectDate}) => {

    const [show , setShow] = useState(true) ; 
    const [date , setDate] = useState(new Date()) ;
    
    const onChange = (event , selectDate) => {
        const currentDate = selectDate || new Date() ; 
        setShow(false) ; 
        setDate(currentDate) ; 
        handleSelectDate(currentDate) ;
    }

    return (
        <div>
            {show && <MonthPicker value={date} mode="short" onChange={onChange} />}
        </div>
    );
};

export default MonthYearPicker;