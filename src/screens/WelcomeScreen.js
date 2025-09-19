import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const WelcomeScreen = ({ navigation }) => {
  return (
    <LinearGradient
      colors={['#0c2af1', '#354deb', '#6173e6']}
      style={styles.container}
    >
      <Image
        source={require('../../assets/logo.png')}
        style={styles.img}
      />
  
      <Text style={styles.title}>Calculate income 24/7</Text>
      <Text style={styles.description}>
        Manage your finances with ease! Track income, expenses, savings, and debts, set financial goals, and analyze your spending with insightful reports. Stay in control of your budget and make smarter financial decisions effortlessly!
      </Text>

      <TouchableOpacity
        style={styles.startButton}
        onPress={() => navigation.navigate('Home')}
      >
       <Text style={styles.startButtonText}>Start Now</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  img: {
    height: 100,
    width: 100,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
    marginBottom: 80,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000', 
    marginTop: 100,
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  startButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#007bff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#fff',
    height: 60,
    width: 180,
    marginTop: 'auto',
    marginBottom: 80,
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000', 
  },
});

export default WelcomeScreen;

