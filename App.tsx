/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {useEffect} from 'react';
import {NewAppScreen} from '@react-native/new-app-screen';
import {Button, StatusBar, StyleSheet, useColorScheme, View} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import {AppEventsLogger, Settings} from 'react-native-fbsdk-next';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    const init = async () => {
      await Settings.initializeSDK();
      console.log('SDK initialized');
      AppEventsLogger.logEvent('app_opened', {
        source: 'app_launch',
      });
      AppEventsLogger.flush();
      console.log('SDK event logged');
    };
    init();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  const sendCustomEvent = () => {
    AppEventsLogger.logEvent('button_clicked', {
      source: 'custom_button',
    });
    AppEventsLogger.flush();
    console.log('Custom event sent');
  };

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
      <Button title="Send Custom Event" onPress={sendCustomEvent} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
