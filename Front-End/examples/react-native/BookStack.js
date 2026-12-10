import { Button, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function Library({ navigation }) {
  return <Button title="Open book 42"
    onPress={() => navigation.navigate('Book', { id: '42' })} />;
}

function Book({ route }) {
  return <Text>Book {route.params.id}</Text>;
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Library" component={Library} options={{ title: 'Library' }} />
        <Stack.Screen name="Book" component={Book} options={{ title: 'Book details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
