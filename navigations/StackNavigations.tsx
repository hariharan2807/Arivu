import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  HomeScreen,
  NewScreen,
  PaymentSplashScreen,
  PlusScreen,
  SingleCategoryScreen,
} from '../Screen';
import { NewAppScreen } from '@react-native/new-app-screen';
// Home Screen

const StackConfig = { headerShown: false };

const HomeStack = createNativeStackNavigator();
const SearchStack = createNativeStackNavigator();
const CategoryStack = createNativeStackNavigator();
const CartStack = createNativeStackNavigator();
const UserStack = createNativeStackNavigator();
const AuthStack = createNativeStackNavigator();

export function Home(props: any) {
  return (
    <HomeStack.Navigator
      screenOptions={StackConfig}
      // initialRouteName="SingleCategoryScreen"
    >
      <HomeStack.Screen name="Home" component={HomeScreen} />

      <HomeStack.Screen
        name="SingleCategoryScreen"
        component={SingleCategoryScreen}
      />
    </HomeStack.Navigator>
  );
}

export function Category(props: any) {
  return (
    <CategoryStack.Navigator screenOptions={StackConfig}>
      {/* <CategoryStack.Screen name="CategoryList" component={CategoryList} /> */}
      <CategoryStack.Screen
        name="PlusScreen"
        component={PlusScreen}
        initialParams={{ service_id: 1 }}
      />
    </CategoryStack.Navigator>
  );
}

// export function Search(props: any) {
//   return (
//     <SearchStack.Navigator screenOptions={StackConfig}>
//       <SearchStack.Screen name="SearchScreen" component={SearchScreen} />
//     </SearchStack.Navigator>
//   );
// }

export function New(props: any) {
  return (
    <CartStack.Navigator screenOptions={StackConfig}>
      <CartStack.Screen name="NewScreen" component={NewScreen} />
    </CartStack.Navigator>
  );
}
export function User(props: any) {
  return (
    <UserStack.Navigator
      initialRouteName="PaymentSplashScreen"
      screenOptions={StackConfig}
    >
      <UserStack.Screen
        name="PaymentSplashScreen"
        component={PaymentSplashScreen}
      />
    </UserStack.Navigator>
  );
}

export function Login(props: any) {
  return (
    <AuthStack.Navigator
      initialRouteName="LoginScreen"
      screenOptions={StackConfig}
    >
      <AuthStack.Screen name="LoginScreen" component={LoginScreen} />
      <AuthStack.Screen name="OTPScreen" component={OTPScreen} />
    </AuthStack.Navigator>
  );
}
