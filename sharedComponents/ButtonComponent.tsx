import React from 'react';
import {View, Text} from 'react-native';
import tailwind from '@tailwind';

interface Prototypes  {
  text : string;
}

export default function ButtonComponent(props: Prototypes) {
  return (
    <View style={[tailwind(' rounded-2xl py-2'),{backgroundColor:"#000000"}]}>
      <Text style={[tailwind(' text-center py-2 text-white font-bold font-15 ')]}>
        {props.text}
      </Text>
    </View>
  );
}
