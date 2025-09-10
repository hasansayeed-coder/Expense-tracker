import { SafeAreaView } from 'react-native-web';
import {DrawerContentScrollView, DrawerItem} from '@react-navigation/drawer';
import {Drawer, Icon} from 'react-native-paper';
import { StyleSheet } from 'react-native';


const CustomSidebar = ({handleToken , ...props}) => {
    return (
        <SafeAreaView style={styles.container}>
            <Image 
                source=''
                style={styles.logo}
            />

            <DrawerContentScrollView {...props}>
                <Drawer.Section style={styles.drawerSection}>
                    <DrawerItem 
                        icon={({color,size}) =>(
                            <Icon name='home-outline' color={color} size={size} />
                        )}
                        label="Home"
                        onPress={() => {
                            props.navigation.navigate('HomeStack');
                        }}
                    />
                    <DrawerItem 
                        icon={({color,size}) =>(
                            <Icon name='clipboard-list' color={color} size={size} />
                        )}
                        label="Categories"
                        onPress={() => {
                            props.navigation.navigate('Categories');
                        }}
                    />
                    <DrawerItem 
                        icon={({color,size}) =>(
                            <Icon name='collapse-all-outline' color={color} size={size} />
                        )}
                        label="Transactions"
                        onPress={() => {
                            props.navigation.navigate('AllTransactions');
                        }}
                    />
                    <DrawerItem 
                        icon={({color,size}) =>(
                            <Icon name='collapse-all-outline' color={color} size={size} />
                        )}
                        label="Reminders"
                        onPress={() => {
                            props.navigation.navigate('ReminderStack');
                        }}
                    />
                    <DrawerItem 
                        icon={({color,size}) =>(
                            <Icon name='chart-areaspline' color={color} size={size} />
                        )}
                        label="Reminders"
                        onPress={() => {
                            props.navigation.navigate('Charts');
                        }}
                    />
                </Drawer.Section>
            </DrawerContentScrollView>
            <Drawer.Section style={styles.bottomDrawerSection}> 
                <DrawerItem 
                    icon={({color , size}) => (
                        <Icon name='exit-to-app' color={color} size={size} />
                    )}
                    label='Sign Out'
                    onPress = {() => {
                        props.navigation.closeDrawer() ;
                        handleToken(null)
                    }}
                />
            </Drawer.Section>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container : {
        flex : 1 , 
    } , 
    logo : {
        resizeMode : 'center' , 
        width : 100 , 
        height : 100 , 
        borderRadius : 100 / 2 ,
        alignSelf : 'center' ,
    } , 
    drawerContent : {
        flex : 1 , 
    } , 
    section : {
        flexDirection : 'row' , 
        alignItems : 'center' , 
        marginRight : 15 ,
    } , 
    drawerSection : {
        marginTop : 15 , 
    }, 
    bottomDrawerSection : {
        marginBottom  :15 , 
        borderTopColor : '#f4f4f4' , 
        borderTopWidth : 1 ,
    }
})

export default CustomSidebar;