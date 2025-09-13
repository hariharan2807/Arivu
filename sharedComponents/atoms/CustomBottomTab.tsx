import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Keyboard,
  Pressable,
} from 'react-native';
import tailwind from '../../tailwind';
// import {useSelector} from 'react-redux';
import assets from '@assets';
import {
  useNavigation,
  useRoute,
  CommonActions,
} from '@react-navigation/native';
import {
  BottomCat,
  BottomCatColor,
  CartColorIcon,
  CartIcon,
  HomeColor,
  HomeIcon,
} from '../../assets/icons';
import assets_manifest from '../assets_manifest';
export default function CustomBottomTab({
  state,
  descriptors,
  navigation,
}: any) {
  const [showTab, setShowTab] = useState(true);
  useEffect(() => {
    let show = Keyboard.addListener('keyboardDidShow', () => {
      setShowTab(false);
    });
    let close = Keyboard.addListener('keyboardDidHide', () => {
      setShowTab(true);
    });
    return () => {
      show.remove();
      close.remove();
    };
  }, []);
  const focusedOptions = descriptors[state.routes[state.index].key].options;
  if (showTab === false) {
    return null;
  }
  return (
    <View style={tailwind('flex flex-row bg-black items-center')}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;
        const isFocused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            try {
              navigation.navigate(route.state.routeNames[0]);
            } catch {
              navigation.navigate(route.name);
            }
          }
        };

        return (
          <TouchableOpacity
            key={index}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            style={{ flex: 1, paddingVertical: 7 }}
          >
            <View
              style={tailwind(
                'flex flex-col justify-center items-center my-1 relative',
              )}
            >

              {index === 0 ? (
                isFocused ? (
                  <HomeColor />
                ) : (
                  <HomeIcon />
                )
              ) : index === 1 ? (
                isFocused ? (
                  <Image
                    source={assets_manifest?.logo}
                    style={[tailwind(''), { height: 18, width: 18 }]}
                    tintColor={'#facb1d'}
                  />
                ) : (
                  <Image
                    source={assets_manifest?.logo}
                    style={[tailwind(''), { height: 18, width: 18 }]}
                    tintColor={'#facb1d'}
                  />
                )
              ) : isFocused ? (
                <Image
                  source={assets_manifest?.fire1}
                  style={[tailwind(''), { height: 18, width: 18 }]}
                  tintColor={'white'}
                />
              ) : (
                <Image
                  source={assets_manifest?.fire}
                  style={[tailwind(''), { height: 18, width: 18 }]}
                  tintColor={'white'}
                />
              )}

              <Text
                style={[
                  tailwind(`pt-1 text-xs`), // removed font-regular since RN doesn’t support it
                  {
                    color: isFocused ? 'white' : 'gray',
                    fontWeight: isFocused ? 'bold' : 'normal', // fixed here
                  },
                ]}
              >
                {label}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
