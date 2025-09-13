import React from 'react';
import Svg, {Defs, G, Path, ClipPath, Rect, Circle} from 'react-native-svg';

export default function CrossIcon() {
  return (
    <Svg width="14" height="15" viewBox="0 0 14 15" fill="none">
      <Path
        d="M10.5 4L3.5 11M3.5 4L10.5 11"
        stroke="#828282"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
