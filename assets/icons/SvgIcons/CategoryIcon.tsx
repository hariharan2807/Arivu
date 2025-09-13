import React from 'react';
import Svg, {Defs, G, Path, ClipPath, Rect} from 'react-native-svg';

export default function CategoryIcon() {
  return (
    <Svg width="20" height="21" viewBox="0 0 20 21" fill="none">
      <G clip-path="url(#clip0_61_739)">
        <Path
          d="M8 19.5625L0.9375 12.5L12 1.4375L18.625 1.875L19.0625 8.5L8 19.5625Z"
          stroke="#B82925"
          stroke-miterlimit="10"
        />
        <Path
          d="M15 6.4375C15.6904 6.4375 16.25 5.87786 16.25 5.1875C16.25 4.49714 15.6904 3.9375 15 3.9375C14.3096 3.9375 13.75 4.49714 13.75 5.1875C13.75 5.87786 14.3096 6.4375 15 6.4375Z"
          stroke="#B82925"
          stroke-miterlimit="10"
        />
        <Path
          d="M9.78125 7.1875L13.3125 10.7188M6.25 10.7188L8.90625 13.375M8 8.9375L9.78125 10.7188"
          stroke="#4F4F4F"
          stroke-miterlimit="10"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_61_739">
          <Rect
            width="20"
            height="20"
            fill="white"
            transform="translate(0 0.5)"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
