import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';

export default function App() {
  const [weight, setWeight] = useState('');
  const [results, setResults] = useState(null);

  const handleCalculate = () => {
    if (!weight || parseFloat(weight) <= 0) {
      Alert.alert('Invalid Input', 'Please enter a valid body weight');
      return;
    }

    const w = parseFloat(weight);

    // Calculations
    const calories = w * 26;
    const protein = w * 2;
    const fat = calories / 30;
    const fiber = calories * 0.14;
    const carbs = (calories - protein * 4 - fat * 9) / 4;
    const water = w / 30;

    setResults({
      calories: calories.toFixed(2),
      protein: protein.toFixed(2),
      fat: fat.toFixed(2),
      fiber: fiber.toFixed(2),
      carbs: carbs.toFixed(2),
      water: water.toFixed(2),
    });
  };

  return (
    <View style={styles.container}>
      <ExpoStatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Nutrition Calculator</Text>
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.label}>Body Weight (KGs)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter weight in KGs"
            keyboardType="decimal-pad"
            value={weight}
            onChangeText={setWeight}
            placeholderTextColor="#999"
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleCalculate}>
          <Text style={styles.buttonText}>Calculate</Text>
        </TouchableOpacity>

        {results && (
          <View style={styles.resultsSection}>
            <Text style={styles.resultsTitle}>Daily Requirements</Text>

            <View style={styles.resultItem}>
              <Text style={styles.resultLabel}>Calories Required</Text>
              <Text style={styles.resultValue}>{results.calories} kcal</Text>
            </View>

            <View style={styles.resultItem}>
              <Text style={styles.resultLabel}>Protein</Text>
              <Text style={styles.resultValue}>{results.protein} g</Text>
            </View>

            <View style={styles.resultItem}>
              <Text style={styles.resultLabel}>Fat</Text>
              <Text style={styles.resultValue}>{results.fat} g</Text>
            </View>

            <View style={styles.resultItem}>
              <Text style={styles.resultLabel}>Fiber</Text>
              <Text style={styles.resultValue}>{results.fiber} g</Text>
            </View>

            <View style={styles.resultItem}>
              <Text style={styles.resultLabel}>Carbohydrates</Text>
              <Text style={styles.resultValue}>{results.carbs} g</Text>
            </View>

            <View style={[styles.resultItem, styles.lastResultItem]}>
              <Text style={styles.resultLabel}>Water</Text>
              <Text style={styles.resultValue}>{results.water} L</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  header: {
    marginBottom: 30,
    marginTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  inputSection: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultsSection: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    marginBottom: 20,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  resultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  lastResultItem: {
    borderBottomWidth: 0,
  },
  resultLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  resultValue: {
    fontSize: 14,
    color: '#007bff',
    fontWeight: '600',
  },
});
