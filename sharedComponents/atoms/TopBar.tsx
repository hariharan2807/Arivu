import React from 'react';
import tailwind from '../../tailwind';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { LeftArrow } from '../../assets/icons';
import { useNavigation } from '@react-navigation/native';

interface Props {
  title: string;
  type: number;
}

export default function TopBar(props: Props) {
  const navigation = useNavigation();
  return (
    <View>
      {props?.type == 1 ? (
        <View
          style={[
            tailwind('flex flex-row justify-between items-center py-4 px-4 '),
            { backgroundColor: '#eef2d9' },
          ]}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <LeftArrow />
          </TouchableOpacity>
          <Text
            style={[
              tailwind('font-taxi-bold font-16 text-black'),
              { fontWeight: Platform?.OS === 'android' ? 'normal' : '500' },
            ]}
          >
            {props.title}
          </Text>
        </View>
      ) : props?.type == 2 ? (
        <View
          style={[
            tailwind('flex-row items-center py-4 px-4'),
            {
              backgroundColor: '#eef2d9',
              position: 'relative',
              // justifyContent: 'center',
            },
          ]}
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{ position: 'absolute', left: 16, zIndex: 10 }}
          >
            <LeftArrow />
          </TouchableOpacity>
          <Text
            style={[
              tailwind('font-taxi-bold text-center font-16 px-10 text-black'),
              { fontWeight: Platform?.OS === 'android' ? 'normal' : '500' },
            ]}
          >
            {props.title}
          </Text>
        </View>
      ) : (
        <View
          style={[
            tailwind('flex flex-row justify-between items-center py-4 px-4'),
            { backgroundColor: '#FFEFC2' },
          ]}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <LeftArrow />
          </TouchableOpacity>
          <Text
            style={[
              tailwind('font-bold text-black'),
              { fontWeight: Platform?.OS === 'android' ? 'normal' : '500' },
            ]}
          >
            {props.title}
          </Text>
        </View>
      )}
    </View>
  );
}
