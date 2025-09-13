import React from 'react';
import Svg, {Circle, Defs, Path, RadialGradient, Stop} from 'react-native-svg';

export default function MapMarkerIcons() {
  return (
    <Svg width="15" height="30" viewBox="0 0 11 22" fill="none">
      <Path d="M6.04759 10.3H4.90039V21.0328H6.04759V10.3Z" fill="#B82925" />
      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M5.51354 0.719238C2.55674 0.719238 0.156738 3.12884 0.156738 6.10004C0.156738 9.07364 2.55674 11.4808 5.51354 11.4808C8.47154 11.4808 10.8703 9.07244 10.8703 6.10004C10.8703 3.12764 8.47274 0.719238 5.51354 0.719238ZM5.70434 2.67044C3.70274 2.67044 2.08274 4.28204 2.08274 6.26684C2.08274 7.06124 1.30514 6.68204 1.30514 5.49284C1.30514 3.50804 2.92514 1.89644 4.92674 1.89644C6.12194 1.89644 6.50354 2.67044 5.70434 2.67044Z"
        fill="#B82925"
      />
    </Svg>
  );
}
