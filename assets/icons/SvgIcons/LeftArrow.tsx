import React from 'react';
import Svg, {Path} from 'react-native-svg';

export default function LeftArrow() {
  return (
    <Svg width="23" height="25" viewBox="0 0 16 12" fill="none">
      <Path
        d="M14.6667 6H1.33334M1.33334 6L6.33334 11M1.33334 6L6.33334 1"
        stroke="black"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
