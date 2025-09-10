import React from 'react';
import { StyleSheet } from 'react-native';
import { Text, View } from 'react-native-web';
import textColor from '../utils/GlobalStyle' ;

const Card = ({item}) => {
    return (
        <View style = {styles.card}>
            <View style={styles.content}>
                <View style={styles.leftContent}>
                    <View style={[styles.color , {backgroundColor : item.color}]}/>
                    <Text style={styles.text}>{item.title}</Text>
                </View>
                <View style={styles.rightContent}>
                    <Text style={styles.text}>{item.percentage}</Text>
                    <Text style={styles.text}>{item.totalExpense}</Text>
                </View>
            </View>
        </View>
    );
};

export default Card;

const styles = StyleSheet.create({
    card : {
        marginVertical : 5 , 
        borderRadius : 8 , 
        backgroundColor : '#fff' , 
        shadowOffset : {width : 1 , height : 1} , 
        shadowOpacity : 0.5 , 
        shadowRadius : 2 , 
        shadowColor : 'black' ,
    } , 
    content : {
        flex : 1 , 
        flexDirection : 'row' , 
        alignItems : 'center' , 
        paddingVertical : 12 , 
        paddingHorizontal : 15 ,
    } , 
    leftContent : {
        flex : 4 , 
        flexDirection : 'row' , 
        justifyContent : 'flex-start' , 
        alignItems : 'center' ,
    } , 
    rightContent : {
        flex : 2 , 
        flexDirection : 'row' , 
        justifyContent : 'space-between' , 
        alignItems : 'center' ,
    } , 
    color : {
        marginRight : 10 , 
        width : 18 , 
        height : 18 , 
        borderRadius : 18 / 2 ,
    } , 
    text : {
        color : textColor ,
    }
})