import React from 'react';
import Svg, {Path, Rect} from 'react-native-svg';

export default function TickRed() {
  return (
    <Svg
      width="20"
      height="20"
      viewBox="0 0 22 22"
      fill="none"
      >
      <Rect width="22" height="22" rx="11" fill="#FF7700" />
      <Path
        d="M6.875 10.8312L9.79182 13.7481L15.5814 7.95851"
        stroke="white"
        stroke-width="2.77778"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
