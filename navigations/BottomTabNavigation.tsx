import React from 'react';
// import {useSelector} from 'react-redux';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CustomBottomTab from '../sharedComponents/atoms/CustomBottomTab';

import { Home, Cart, User, Category, Login, New } from './StackNavigations';

const BottomTab = createBottomTabNavigator();

const config = { headerShown: false };

export default function BottomTabNavigation(props: any) {
  const UserState = '1';

  return (
    <BottomTab.Navigator
      screenOptions={config}
      tabBar={props => <CustomBottomTab {...props} />}
    >
      <BottomTab.Screen name="Home" component={Home} />
      {UserState === '1' ? (
        <BottomTab.Screen name="User" component={User} />
      ) : (
        <BottomTab.Screen name="Plus" component={Category} />
      )}
      <BottomTab.Screen name="New" component={New} />
    </BottomTab.Navigator>
  );
}
