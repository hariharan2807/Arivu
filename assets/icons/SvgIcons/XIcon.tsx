import React from 'react';
import Svg, {Path} from 'react-native-svg';

export default function XIcon() {
  return (
    <Svg width="13" height="13" viewBox="0 0 12 12" fill="none">
      <Path
        d="M10.5 1.5L1.5 10.5M1.5 1.5L10.5 10.5"
        stroke="#828282"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
