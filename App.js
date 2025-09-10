import { LogBox } from 'react-native';
import Index from './src/index';
import { SafeAreaProvider } from 'react-native-safe-area-context';


export default function App() {
  return(
  <SafeAreaProvider>
    <Index />
  </SafeAreaProvider>
  )
  
}

