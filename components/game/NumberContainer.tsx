import { Colors } from '@/constants/colors';
import { StyleSheet, Text, View } from 'react-native';

function NumberContainer({ children }) {
  return (
    <View style={styles.container}>
      <Text style={styles.numberText}>{children}</Text>
    </View>
  );
}

export default NumberContainer;

const styles = StyleSheet.create({
  container: {
    borderWidth: 4,
    borderColor: Colors.secondary500,
    padding: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 24,
  },
  numberText: {
    color: Colors.secondary500,
    fontSize: 36,
    fontFamily: 'open-sans-bold',
  },
});
