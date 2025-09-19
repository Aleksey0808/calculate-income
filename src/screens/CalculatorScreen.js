import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const CalculatorScreen = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handlePress = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
    setResult("");
  };

  const handleCalculate = () => {
    try {
      setResult(eval(input).toFixed(2)); 
    } catch (error) {
      setResult("Error");
    }
  };

  return (
    <LinearGradient colors={["#0163be", "#1e8cf3", "#79afe1"]} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Экран вывода */}
        <View style={styles.outputContainer}>
          <Text style={styles.inputText}>{input}</Text>
          <Text style={styles.resultText}>{result}</Text>
        </View>

        <View style={styles.buttonContainer}>
          {["7", "8", "9", "/"].map((item) => (
            <CalcButton key={item} label={item} onPress={handlePress} />
          ))}
          {["4", "5", "6", "*"].map((item) => (
            <CalcButton key={item} label={item} onPress={handlePress} />
          ))}
          {["1", "2", "3", "-"].map((item) => (
            <CalcButton key={item} label={item} onPress={handlePress} />
          ))}
          {["0", ".", "+", "="].map((item) => (
            <CalcButton
              key={item}
              label={item}
              onPress={item === "=" ? handleCalculate : handlePress}
            />
          ))}
        </View>

        <View style={styles.bottomButtons}>
          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
            <Icon name="close-circle" size={28} color="#fff" />
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const CalcButton = ({ label, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        label === "=" && styles.equalsButton,
        isNaN(label) && styles.operatorButton,
      ]}
      onPress={() => onPress(label)}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
  },
  outputContainer: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 20,
    borderRadius: 15,
    alignItems: "flex-end",
    marginBottom: 20,
  },
  inputText: {
    fontSize: 24,
    color: "#fff",
  },
  resultText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
  },
  buttonContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  button: {
    width: "22%",
    aspectRatio: 1,
    backgroundColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    marginVertical: 10,
  },
  buttonText: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "bold",
  },
  operatorButton: {
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  equalsButton: {
    backgroundColor: "#27ae60",
  },
  bottomButtons: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  clearButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#c0392b",
    padding: 15,
    borderRadius: 10,
  },
  clearText: {
    fontSize: 16,
    color: "#fff",
    marginLeft: 10,
  },
});

export default CalculatorScreen;
