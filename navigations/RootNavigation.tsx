import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Host } from 'react-native-portalize';

import BottomTabNavigation from './BottomTabNavigation';
import { PaymentSplashScreen, SingleCategoryScreen } from '../Screen';
const RootNavigator = createNativeStackNavigator();

const StackConfig = { headerShown: false };

export default function RootNavigation() {
  const linking = {
    prefixes: ['productPage://'],
    config: {
      screens: {
        ProductPageScreen: {
          path: 'ProductPageScreen/:product_id',
          parse: {
            product_id: product_id => `${product_id}`,
          },
        },
        Home: {
          path: 'Home',
        },
      },
    },
  };

  return (
    <NavigationContainer linking={linking}>
      <Host>
        <RootNavigator.Navigator
          initialRouteName="BottomTabNavigation"
          screenOptions={StackConfig}
        >
          <RootNavigator.Screen
            component={BottomTabNavigation}
            name="BottomTabNavigation"
          />
          <RootNavigator.Screen
            component={SingleCategoryScreen}
            name="SingleCategoryScreen"
          />
  <RootNavigator.Screen
            component={PaymentSplashScreen}
            name="PaymentSplashScreen"
          />


        </RootNavigator.Navigator>
      </Host>
    </NavigationContainer>
  );
}
