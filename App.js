// To run the app, you can use the following command in your terminal:
// npm run web

import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import FlowerlandingPage from './FlowerLandingPage';

export default function App() {
  return (
    <SafeAreaView style={styles.container}> {/* Use SafeAreaView to ensure content is displayed within the safe area boundaries of a device */}
     <FlowerlandingPage/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
