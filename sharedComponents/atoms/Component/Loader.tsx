import ContentLoader, { Circle, Rect, } from 'react-content-loader/native';
import { useWindowDimensions, View } from 'react-native';
import tailwind from '../../../tailwind';
// import { Rect } from 'react-native-svg';

export const MyLoader = (props: any) => {
  const { width, height } = useWindowDimensions();

  return (
    <View>
      {props.from === 0 ? (
        <View style={{ height: 150, marginLeft: 18 }}>
          <ContentLoader
            speed={1}
            backgroundColor="#dcdde1"
            foregroundColor="#ecebeb"
          >
            <Rect x="0" y="0" rx="5" ry="5" width="135" height="128" />
            <Rect x="145" y="0" rx="5" ry="5" width="135" height="128" />
            <Rect x="290" y="0" rx="5" ry="5" width="135" height="128" />
          </ContentLoader>
        </View>
      ) : props.from === 1 ? (
        <View style={[tailwind('ml-4'), { height: 150 }]}>
          <ContentLoader
            speed={1}
            backgroundColor="#dcdde1"
            foregroundColor="#ecebeb"
          >
            <Rect x="0" y="0" rx="10" ry="10" width={width - 30} height="140" />
          </ContentLoader>
        </View>
      ) : props.from === 2 ? (
        <View style={[tailwind('ml-4'), { height: 150 }]}>
          <ContentLoader
            speed={1}
            backgroundColor="#dcdde1"
            foregroundColor="#ecebeb"
          >
            <Rect x="0" y="0" rx="5" ry="5" width="120" height="100" />
            <Rect x="0" y="105" rx="4" ry="4" width="115" height="13" />
            <Rect x="130" y="0" rx="5" ry="5" width="120" height="100" />
            <Rect x="130" y="105" rx="5" ry="5" width="115" height="13" />
            <Rect x="260" y="0" rx="5" ry="5" width="120" height="100" />
            <Rect x="265" y="105" rx="5" ry="5" width="115" height="13" />
          </ContentLoader>
        </View>
      ) : props.from === 3 ? (
        <View style={[tailwind('ml-4 mt-3'), { height: 110 }]}>
          <ContentLoader
            speed={1.2}
            backgroundColor="#333"
            foregroundColor="#555"
          >
            <Circle cx="50" cy="40" r="35" />
            <Rect x="0" y="83" rx="5" ry="5" width="100" height="13" />
            <Circle cx="175" cy="40" r="35" />
            <Rect x="130" y="83" rx="5" ry="5" width="100" height="13" />
            <Circle cx="315" cy="40" r="35" />
            <Rect x="263" y="83" rx="5" ry="5" width="100" height="13" />
          </ContentLoader>
        </View>
      ) : props.from === 4 ? (
        <View style={[tailwind('ml-3'), { height: 250 }]}>
          <ContentLoader
            speed={1}
            backgroundColor="#dcdde1"
            foregroundColor="#ecebeb"
          >
            <Rect x="0" y="0" rx="10" ry="10" width="205" height="200" />
            <Rect x="220" y="0" rx="10" ry="10" width="205" height="200" />
          </ContentLoader>
        </View>
      ) : props.from === 5 ? (
        <View style={[tailwind('ml-4'), { height: 200 }]}>
          <ContentLoader
            speed={1}
            backgroundColor="#dcdde1"
            foregroundColor="#ecebeb"
          >
            <Rect x="0" y="0" rx="10" ry="10" width="160" height="180" />
            <Rect x="180" y="0" rx="10" ry="10" width="160" height="180" />
          </ContentLoader>
        </View>
      ) : props.from === 6 ? (
        <View style={[tailwind('ml-4'), { height: 60 }]}>
          <ContentLoader
            speed={1.2}
            backgroundColor="#333"
            foregroundColor="#555"
          >
            <Rect x="0" y="20" rx="5" ry="15" width="150" height="20" />
          </ContentLoader>
        </View>
      ) : props.from === 7 ? (
        <View style={[tailwind('ml-4 mt-2'), { height: 150 }]}>
          <ContentLoader
            speed={1.2}
            backgroundColor="#333"
            foregroundColor="#555"
          >            
          {/* <Rect x="0" y="0" rx="8" ry="8" width="100%" height="40" /> */}

            {/* <Circle cx="50" cy="40" r="35" /> */}
            <Rect x="0" y="10" rx="5"  ry="5"  width="100" height="700" />
            {/* <Circle cx="175" cy="40" r="35" /> */}
            <Rect x="130" y="10" rx="5" ry="5" width="100" height="700" />
            {/* <Circle cx="315" cy="40" r="35" /> */}
            <Rect x="263" y="10" rx="5" ry="15" width="100" height="700" />
          </ContentLoader>
        </View>
      ) : (
        <View style={{ padding: 10 }}>
          <ContentLoader
            speed={1.2}
            width={400}
            height={200}
            backgroundColor="#333"
            foregroundColor="#555"
          >
            {/* Search bar */}
            {/* <Rect x="0" y="0" rx="8" ry="8" width="100%" height="40" /> */}

            {/* Circles row */}
            <Circle cx="30" cy="80" r="25" />
            <Rect x="10" y="115" rx="4" ry="4" width="40" height="10" />

            <Circle cx="110" cy="80" r="25" />
            <Rect x="90" y="115" rx="4" ry="4" width="40" height="10" />

            <Circle cx="190" cy="80" r="25" />
            <Rect x="170" y="115" rx="4" ry="4" width="40" height="10" />

            <Circle cx="270" cy="80" r="25" />
            <Rect x="250" y="115" rx="4" ry="4" width="40" height="10" />

            {/* Second row of circles */}
            {/* <Circle cx="30" cy="160" r="25" />
  <Rect x="10" y="195" rx="4" ry="4" width="40" height="10" />

  <Circle cx="110" cy="160" r="25" />
  <Rect x="90" y="195" rx="4" ry="4" width="40" height="10" />

  <Circle cx="190" cy="160" r="25" />
  <Rect x="170" y="195" rx="4" ry="4" width="40" height="10" />

  <Circle cx="270" cy="160" r="25" />
  <Rect x="250" y="195" rx="4" ry="4" width="40" height="10" /> */}

            {/* Rectangles (cards) */}
            {/* <Rect x="0" y="230" rx="10" ry="10" width="100" height="120" />
  <Rect x="120" y="230" rx="10" ry="10" width="100" height="120" />
  <Rect x="240" y="230" rx="10" ry="10" width="100" height="120" /> */}
          </ContentLoader>
        </View>
      )}
    </View>
  );
};
