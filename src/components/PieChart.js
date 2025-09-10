import React from 'react';
import {textColor} from '../utils/GlobalStyle' ;
import { View } from 'react-native-web';
import Pie from 'react-native-pie';


const PieChart = ({categories , total}) => {

    const rupeesSymbol = `\u20B9` ; 
    const gaugeText = `${total} ${rupeesSymbol}` ;

    let data = [] ; 
    if(categories !== null){
        data = categories.map(item => {
            let obj = {} ;
            obj.percentage = item.percentage ; 
            obj.color = item.color ; 

            return obj ;
        }) ;
    }
    return (
        <View style={styles.container}>
            <Pie 
                radius={90} innerRadius={50} section={data} backgroundColor='#ddd'
            />

            <View style={styles.gauge}>
                <Text style={styles.gaugeText}>{gaugeText}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container : {
        width : 175 , 
        alignItems : 'center' , 
    } , 
    gauge : {
        position : 'absolute' , 
        width : 100 , 
        height : 100 , 
        alignItems : 'center' , 
        justifyCenter : 'center' ,
    } , 
    gaugeText : {
        backgroundColor : 'transparent' , 
        color : textColor , 
        fontSize : 24 , 
        fontWeight : '500' ,
    }
})

export default PieChart;