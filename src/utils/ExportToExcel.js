
import moment from 'moment';
import React from 'react';
import { Alert, PermissionsAndroid } from 'react-native';
var RNFS = require('react-native-fs') ; 
import XLSX from 'xlsx'

const ExportToExcel =async( type , selectedDate , data) => {

    let presentDate = new Date() ; 
    if(type === 'Day')selectedDate = moment(selectedDate).format('DD-MMM-YYYY') ;
    else if(type === 'Month'){
        moment(selectedDate).format('MMMM,YYYY') ;
    }
    else if(type === 'Year'){
        selectedDate = selectedDate.toString() ;
    }else{
        selectedDate = '' ;
    }

    const filePath = RNFS.DownloadDirectoryPath ; 
    const fileName = `${filePath}/Report(${selectedDate})_${presentDate.getTime()}.xlsx` ; 

    const exportDataToExcel = () => {
        let wb = XLSX.utils.book_new() ;
        let ws = XLSX.utils.json_to_sheet(data) ; 
        XLSX.utils.book_append_sheet(wb , ws , selectedDate) ; 
        const wbout = XLSX.write(wb , {type : 'binary' , bookType : 'xlsx'}) ; 


        RNFS.writeFile(fileName , wbout , 'ascii')
        .then(r => {
            Alert.alert('Successful' , 'Exported successfully , Check your downloads' , 
                [
                    {
                        text : 'Ok' ,
                    }
                ] , {cancelable : true} ,
            )
            console.log('Success') ;
        }).catch(e => {
            Alert.alert('Unsuccessful!' , 'Please try again' , [
                {
                    text : 'Ok' , 
                }
            ] , {cancelable : true} ,
            ) ;
            console.log('Error ',e) ;
        });
    };

    try{

        let isPermitedExternalStorage = await PermissionsAndroid.check(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE ,
        ) ;

        if(!isPermitedExternalStorage){
            const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE , {
                title : 'Storage Permission needed' , 
                buttonNeutral : 'Ask Me Later' , 
                buttonNegative : 'Cancel' ,
                buttonPositive : 'OK' ,
            });


            if(granted === PermissionsAndroid.RESULTS.GRANTED){
                console.log('Permission granted') ;
                exportDataToExcel() ;
            }else{
                console.log('Permission denied')
            }
        }else{
            exportDataToExcel() ;
        }
    }catch(e){
        Alert.alert('Unsuccessful' , 'A problem occured. PLease try again later' , [
            {
                text : 'Ok'
            },
        ] , {cancelable : true}) ;

        console.log('Error while checking permission') ; 
        console.log(e) ;
    }
};

export default ExportToExcel;