const { useState, useEffect } = require("react")
import { View } from 'react-native';
import {getData, removeData, storeData} from './utils/LocalStorage' ;
import Loading from './components/Loading' ;
import {NavigationContainer} from '@react-navigation/native';
import AppStack from './navigation/AppStack' ;
import AuthStack from './navigation/AuthStack' ;

const Index = () => {
    const [token , setToken] = useState(null) ; 
    const [loading , setLoading] = useState(false) ;


    const handleToken = (value) => {
        setLoading(true) ; 
        if(value === null)removeData() ;
        else {
            storeData() ;
        }

        setToken(value) ; 
        setLoading(false) ;
    }

    useEffect(() => {
        (async function(){
            setLoading(true) ; 

            const val = await getData() ; 
            setToken(val) ; 
            setLoading(false) ;
        })()
    } , [])

    if(loading){
        return (
            <View style={{flex: 1 , justifyContent : 'center' , alignItems : 'center'}}>
                <Loading message='Checking session...'/>
            </View>
        )
    }

    return (
         <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Hello World</Text>
    </View>
    )
}

{/* <NavigationContainer>
            {token === null ? (
                <AuthStack handleToken={handleToken} />
            ) : (
                <AppStack token={token} handleToken={handleToken} />
            )}
        </NavigationContainer> */}

export default Index ;