import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
} from 'react-native';
import tailwind from '../../../tailwind';
import assets_manifest from '../../assets_manifest';
import Entypo from 'react-native-vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';
export const HomeTopBar = (props: any) => {
  const navigation = useNavigation();
  return (
    <View>
      {props?.type === 0 && (
        <View style={[tailwind('flex-row px-3 items-center')]}>
          <View style={[tailwind('flex-row items-center ')]}>
            <Image
              style={[tailwind(''), { height: 50, width: 30 }]}
              resizeMode="contain"
              source={assets_manifest?.logo}
            />
            <Text style={[tailwind('px-3 font-26 font-bold text-white')]}>
              arivu
            </Text>
          </View>
          <TouchableOpacity
            style={[tailwind('flex-row items-center '), { marginLeft: 'auto' }]}
          >
            <Image
              style={[tailwind(''), { height: 30, width: 30 }]}
              resizeMode="contain"
              source={assets_manifest?.user}
            />
          </TouchableOpacity>
        </View>
      )}
      {props?.type === 1 && (
        <ImageBackground
          source={assets_manifest?.banner}
          style={[tailwind('w-full'), { height: 100, width: '100%' }]}
          resizeMode="cover"
        >
          {/* Light black overlay */}
          <View style={{}} />

          <View style={[tailwind('flex-row px-3 items-center h-full')]}>
            <TouchableOpacity
              onPress={() => navigation?.goBack()}
              style={[tailwind('mr-2')]}
            >
              <Image
                style={{ height: 20, width: 20, tintColor: 'white' }}
                source={require('../../../assets/images/arrow.png')}
              />
            </TouchableOpacity>

            <Text style={[tailwind('font-26 font-bold text-white')]}>
              {props?.title}
            </Text>
          </View>
          <TouchableOpacity></TouchableOpacity>
        </ImageBackground>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  bg: {
    width: '100%',
  },
  // light-gray overlay (adjust alpha to taste)
  overlayLight: {
    ...StyleSheet.absoluteFillObject, // cover full image
    backgroundColor: 'rgba(192,192,192,0.7)', // light black overlay
  },
  // If you use light overlay, use dark text
  title: {
    color: '#000',
  },
});
