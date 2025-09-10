import React from 'react';
import { TouchableOpacity } from 'react-native';
import { primaryColor } from '../utils/GlobalStyle';

const FormButton = ({buttonTitle , ...rest}) => {
    return (
        <TouchableOpacity style={styles.buttonContainer} {...rest}>
            <Text style={styles.buttonText}>{buttonTitle}</Text>
        </TouchableOpacity>
    );
};

export default FormButton;

const styles = StyleSheet.create({
    buttonContainer : {
        marginTop : 10 , 
        width : '100%' , 
        height : windowHeight / 15 , 
        backgroundColor : primaryColor , 
        padding : 10 , 
        alignItems : 'center' , 
        justifyContent : 'center' , 
        borderRadius : 3 ,
    } , 
    buttonText : {
        fontSize : 18 , 
        color : '#fff' , 
        fontFamily : 'Lato-regular' ,
    }
})