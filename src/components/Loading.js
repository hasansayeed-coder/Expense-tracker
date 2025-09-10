import React from 'react';
import { ActivityIndicator, View } from 'react-native-web';
import { primaryColor } from '../utils/GlobalStyle';

const Loading = ({message}) => {
    return (
        <View>
            <ActivityIndicator size='large' color={primaryColor} />
            
            {message !== undefined && (
                <Text style={{color : '#A5A5A5'}}>
                    {message}
                </Text>
            )}
        </View>
    );
};

export default Loading;