import React from 'react';
import Svg, {Path} from 'react-native-svg';

export default function RightArrow(props:any) {
  return (
    <Svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <Path
        d="M7.5 15L12.5 10L7.5 5"
        stroke={props?.type==1?"black":"#BDBDBD"}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
