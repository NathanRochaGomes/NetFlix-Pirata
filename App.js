import 'react-native-gesture-handler';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider } from 'react-native-paper';
import HomeScreen from './src/screens/HomeScreen';
import DetailsScreen from './src/screens/DetailsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <StatusBar barStyle="light-content" backgroundColor="#6200ee" />
        <Stack.Navigator
          initialRouteName="Lista"
          screenOptions={{
            headerStyle: { backgroundColor: '#6200ee' },
            headerTintColor: '#fff',
            contentStyle: { backgroundColor: '#f5f5f5' },
          }}
        >
          <Stack.Screen name="Lista" component={HomeScreen} options={{ title: 'Lista de Filmes' }} />
          <Stack.Screen
            name="Detalhes"
            component={DetailsScreen}
            options={({ route }) => ({ title: route.params.movie.Title })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
