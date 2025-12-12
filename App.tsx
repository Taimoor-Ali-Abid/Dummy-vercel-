/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { View, Text, StyleSheet, Platform, StatusBar, SafeAreaView } from 'react-native';

function App() {
  console.log('App rendering on:', Platform.OS);
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1a0a2e" />
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>🎮 Gaming Platform</Text>
          <Text style={styles.subtitle}>Welcome to AwesomeProject</Text>
          
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>✅ App is working!</Text>
            <Text style={styles.platformText}>Platform: {Platform.OS}</Text>
          </View>
          
          <View style={styles.featuresBox}>
            <Text style={styles.featuresTitle}>Features:</Text>
            <Text style={styles.featureItem}>🏠 Home Screen</Text>
            <Text style={styles.featureItem}>💼 Wallet Management</Text>
            <Text style={styles.featureItem}>💵 Cashout</Text>
            <Text style={styles.featureItem}>👤 Profile</Text>
            <Text style={styles.featureItem}>🕐 History</Text>
          </View>
          
          <Text style={styles.footer}>Ready for Vercel Deployment 🚀</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1a0a2e',
  },
  container: {
    flex: 1,
    backgroundColor: '#1a0a2e',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#8b2fc9',
    marginBottom: 30,
    textAlign: 'center',
  },
  infoBox: {
    backgroundColor: '#2d1b4e',
    padding: 20,
    borderRadius: 12,
    width: '100%',
    marginBottom: 20,
    alignItems: 'center',
  },
  infoText: {
    fontSize: 18,
    color: '#4a90e2',
    fontWeight: '600',
    marginBottom: 10,
  },
  platformText: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.7,
  },
  featuresBox: {
    backgroundColor: '#2d1b4e',
    padding: 20,
    borderRadius: 12,
    width: '100%',
    marginBottom: 20,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 15,
    textAlign: 'center',
  },
  featureItem: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 8,
    paddingLeft: 10,
  },
  footer: {
    fontSize: 14,
    color: '#8b2fc9',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default App;
