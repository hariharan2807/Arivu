import React from 'react';
import Svg, {Circle, Path} from 'react-native-svg';

export default function PendingIcon() {
  return (
    <Svg
      width="20"
      height="21"
      viewBox="0 0 20 21"
      fill="none"
      >
      <Path
        d="M10.0001 18.8334C14.6025 18.8334 18.3334 15.1024 18.3334 10.5C18.3334 5.89765 14.6025 2.16669 10.0001 2.16669C5.39771 2.16669 1.66675 5.89765 1.66675 10.5C1.66675 15.1024 5.39771 18.8334 10.0001 18.8334Z"
        fill="#F2C94C"
      />
      <Circle cx="5.49976" cy="10.5001" r="1.25" fill="white" />
      <Circle cx="9.99976" cy="10.5001" r="1.25" fill="white" />
      <Circle cx="14.4998" cy="10.5001" r="1.25" fill="white" />
    </Svg>
  );
}
