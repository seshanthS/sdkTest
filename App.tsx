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
  const [error, setError] = React.useState<string | null>(null);
  
  // Add runtime error boundary
  React.useEffect(() => {
    const originalError = console.error;
    console.error = (...args) => {
      const errorMsg = args.join(' ');
      if (errorMsg.includes('slice') || errorMsg.includes('undefined')) {
        setError(`Runtime Error: ${errorMsg}`);
      }
      originalError(...args);
    };
    
    return () => {
      console.error = originalError;
    };
  }, []);

  if (error) {
    return (
      <View style={[styles.container, { paddingTop: safeAreaInsets.top, padding: 20, justifyContent: 'center' }]}>
        <View style={{ backgroundColor: '#ffebee', padding: 15, borderRadius: 8, marginBottom: 20 }}>
          <Text style={{ color: '#c62828', fontSize: 16, fontWeight: 'bold' }}>
            🐛 Runtime Error Detected
          </Text>
          <Text style={{ color: '#c62828', fontSize: 14, marginTop: 10 }}>
            {error}
          </Text>
          <Text style={{ color: '#666', fontSize: 12, marginTop: 10 }}>
            This suggests a polyfill issue with Buffer/Uint8Array operations
          </Text>
        </View>
        <Button 
          title="Retry App" 
          onPress={() => setError(null)}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: safeAreaInsets.top }]}>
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
