import { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/**
 * KEYBOARD TEST SCREEN
 * Paling sederhana - hanya untuk test keyboard
 */
export default function TestKeyboard() {
  const [text, setText] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Keyboard Test</Text>
        
        {/* TEST 1: Minimal TextInput */}
        <Text style={styles.label}>Test 1: Minimal Input</Text>
        <TextInput
          style={styles.input1}
          placeholder="Tap here - keyboard harus muncul"
          value={text}
          onChangeText={setText}
        />
        
        {/* TEST 2: Input dengan border */}
        <Text style={styles.label}>Test 2: Input dengan styling</Text>
        <TextInput
          style={styles.input2}
          placeholder="Tap here juga"
        />
        
        {/* TEST 3: Input dalam View */}
        <Text style={styles.label}>Test 3: Input dalam View</Text>
        <View style={styles.wrapper}>
          <TextInput
            style={styles.input3}
            placeholder="Input dalam View"
          />
        </View>
        
        <Text style={styles.result}>Text yang diketik: {text}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 10,
  },
  input1: {
    height: 50,
    borderWidth: 1,
    borderColor: 'red',
    padding: 10,
    fontSize: 16,
  },
  input2: {
    height: 50,
    borderWidth: 2,
    borderColor: 'blue',
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#f0f0f0',
  },
  wrapper: {
    borderWidth: 1,
    borderColor: 'green',
    borderRadius: 10,
  },
  input3: {
    height: 50,
    padding: 10,
    fontSize: 16,
  },
  result: {
    marginTop: 30,
    fontSize: 16,
    fontWeight: '600',
    color: 'green',
  },
});
