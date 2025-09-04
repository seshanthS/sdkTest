/**
 * Sample React Native App with Self SDK Integration
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { Button, StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { SelfMobileSdk, useSelfClient } from '@selfxyz/mobile-sdk-alpha';
import { selfSdkConfig } from './src/config/selfConfig';
import { selfAdapters } from './src/adapters/selfAdapters';
import { SelfDemo } from './src/components/SelfDemo';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SelfMobileSdk config={selfSdkConfig} adapters={selfAdapters}>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <AppContent />
      </SafeAreaProvider>
    </SelfMobileSdk>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  // const client = useSelfClient();

  return (
    <View style={[styles.container, { paddingTop: safeAreaInsets.top }]}>
      
      {/* <Button title="Scan Document" onPress={() => client.scanDocument({ mode: 'mrz' })} /> */}
      <SelfDemo />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
