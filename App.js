import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import CoolButton from './CoolButton';
 
export default function App() {
  const [num, setNum] = useState('');
 
  return (
    <View style={styles.container}>
      <Text>Gomb teszt</Text>
 
      <CoolButton
        title="nyomj meg" 
        onPress={() => setNum(36)}
        
        />
 
      <Text>{num}</Text>
 
      <StatusBar style="auto" />
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#7FFFD4',
    alignItems: 'center',
    justifyContent: 'center',
  },
});