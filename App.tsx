/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import {
  StatusBar,
  // SafeAreaView,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import tailwind from './tailwind';
import RootNavigation from './navigations/RootNavigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { QueryClient, QueryClientProvider } from 'react-query';
import Toast from 'react-native-toast-message';
import { toastConfig } from './sharedComponents/toastConfig';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const queryClient = new QueryClient();

  return (
    <GestureHandlerRootView style={[tailwind('flex-1')]}>
      <SafeAreaView style={{ flex: 1, backgroundColor: 'black' }}>
        {/* <Provider store={store}> */}
        <QueryClientProvider client={queryClient}>
          <RootNavigation />
        </QueryClientProvider>
        {/* </Provider> */}
        <Toast config={toastConfig} />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
