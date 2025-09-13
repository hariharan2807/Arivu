import React from 'react';
import Svg, {Defs, G, Path, ClipPath, Rect, Circle} from 'react-native-svg';

export default function CalenderIcon() {
  return (
    <Svg width="24" height="25" viewBox="0 0 24 25" fill="none">
      <Path
        d="M21 13V9.3C21 7.61984 21 6.77976 20.673 6.13803C20.3854 5.57354 19.9265 5.1146 19.362 4.82698C18.7202 4.5 17.8802 4.5 16.2 4.5H7.8C6.11984 4.5 5.27976 4.5 4.63803 4.82698C4.07354 5.1146 3.6146 5.57354 3.32698 6.13803C3 6.77976 3 7.61984 3 9.3V17.7C3 19.3802 3 20.2202 3.32698 20.862C3.6146 21.4265 4.07354 21.8854 4.63803 22.173C5.27976 22.5 6.11984 22.5 7.8 22.5H12.5M21 10.5H3M16 2.5V6.5M8 2.5V6.5"
        stroke="black"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M18.8438 17.1625V19.375L20.3187 20.1125M22.5312 19.375C22.5312 21.4116 20.8803 23.0625 18.8438 23.0625C16.8072 23.0625 15.1562 21.4116 15.1562 19.375C15.1562 17.3384 16.8072 15.6875 18.8438 15.6875C20.8803 15.6875 22.5312 17.3384 22.5312 19.375Z"
        stroke="#B82925"
        stroke-width="1.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
