import React from 'react';
import Svg, {Path} from 'react-native-svg';

export default function DownArrow() {
  return (
    <Svg width="12" height="8" viewBox="0 0 12 8" fill="none">
      <Path
        d="M1 1.5L6 6.5L11 1.5"
        stroke="#333333"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
