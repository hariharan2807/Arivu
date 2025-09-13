import React from 'react';
import Svg, {Defs, G, Path, ClipPath, Rect, Circle} from 'react-native-svg';

export default function IncrementIcon() {
  return (
    <Svg width="28" height="29" viewBox="0 0 28 29" fill="none">
      <Path
        d="M14 10.5V18.5M10 14.5H18"
        stroke="#B82925"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Rect x="0.5" y="1" width="27" height="27" rx="13.5" stroke="#E0E0E0" />
    </Svg>
  );
}
