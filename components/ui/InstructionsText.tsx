import { Colors } from '@/constants/colors';
import { StyleSheet, Text } from 'react-native';

function InstructionText({ children, style }) {
  return <Text style={[styles.instructionsText, style]}>{children}</Text>;
}
export default InstructionText;

const styles = StyleSheet.create({
  instructionsText: {
    color: Colors.secondary500,
    fontSize: 24,
    fontFamily: 'open-sans',
  },
});
