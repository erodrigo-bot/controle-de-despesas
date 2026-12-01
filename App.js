
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';

import AppNavigation from './src/navigation/AppNavigation';
import { DespesasProvider } from './src/context/DespesasContext';

export default function App() {
  return (
    <DespesasProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <AppNavigation />
      </NavigationContainer>
    </DespesasProvider>
  );
}
