import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import tailwind from '../tailwind';
import { TopBar } from '../sharedComponents';
import { SearchHome1 } from '../assets/icons';
import assets_manifest from '../sharedComponents/assets_manifest';
export default function NewScreen() {
  const Data = [
    { name: 'All' },
    { name: 'Arasu Info' },
    { name: 'English Speaking' },
    { name: 'Part Time Incomen' },
    { name: 'Youtube' },
    { name: 'Instagram' },
    { name: 'Finance' },
    { name: 'Mobile Tricks' },
  ];
  const [selected, setSelected] = useState(Data?.[0]?.name);
  const ITEM_WIDTH = (Dimensions.get('window').width - 20) / 3.5;

  const TopCategory1 = [
    {
      name: 'Arasu Info',
      pic: 'https://i.pinimg.com/736x/92/cb/a5/92cba5863213cbd27ddd29fc12f2fff3.jpg',
    },
    {
      name: 'English Speaking',
      pic: 'https://i.pinimg.com/1200x/26/ff/4a/26ff4afa5ccdb26b7ca50d4d1fda5046.jpg',
    },
    {
      name: 'Part Time Income',
      pic: 'https://i.pinimg.com/736x/ec/0f/19/ec0f194bbde170fc1317877560548a68.jpg',
    },
    {
      name: 'Youtube',
      pic: 'https://i.pinimg.com/736x/57/cb/b5/57cbb5417527a31ffda38f1d07947360.jpg',
    },
    {
      name: 'Instagram',
      pic: 'https://i.pinimg.com/1200x/2c/38/f0/2c38f0fb1b0a146620b36927c2ff2331.jpg',
    },
    {
      name: 'Finace',
      pic: 'https://i.pinimg.com/736x/84/b9/f8/84b9f8d01f0679808606b8add30e9df2.jpg',
    },
    {
      name: 'Mobile Tricks',
      pic: 'https://i.pinimg.com/736x/0c/c0/c6/0cc0c62ad180dae1682a0ffda18d0485.jpg',
    },
  ];
  return (
    <View style={[tailwind('bg-black py-4 h-full'), {}]}>
      {/* Header */}
      <View style={[tailwind('flex-row items-center px-4 mb-3')]}>
        <Text style={[tailwind('text-white font-bold text-xl')]}>
          New Releases
        </Text>
        <View style={{ marginLeft: 'auto' }}>
          <Image
            source={assets_manifest?.Search}
            style={{ width: 20, height: 20, tintColor: 'white' }}
          />
        </View>
      </View>
      <View style={[tailwind('flex-row ')]}>
        <ScrollView style={[tailwind('')]} horizontal>
          {Data?.map((item: any, index: any) => {
            const isSelected = selected === item?.name;
            return (
              <TouchableOpacity
                style={[
                  tailwind('mx-2'),
                  {
                    paddingVertical: 10,
                    paddingHorizontal: 16,
                    borderRadius: 20,
                    backgroundColor: isSelected ? 'white' : 'black',
                    borderWidth: 1,
                    borderColor: isSelected ? '#126cfe' : 'gray',
                  },
                ]}
                onPress={() => setSelected(item?.name)}
              >
                <Text
                  style={{
                    color: isSelected ? 'black' : 'white',
                    fontWeight: '600',
                  }}
                >
                  {item?.name}
                </Text>
              </TouchableOpacity>
            );
          })}{' '}
        </ScrollView>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ paddingHorizontal: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={{
                marginVertical: 12,
                paddingHorizontal: 12,
                fontSize: 26,
                color: 'white',
                fontWeight: 'bold',
              }}
            >
              Today
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
            }}
          >
            {TopCategory1.map((item, index) => (
              <TouchableOpacity
                key={item.key ?? index}
                activeOpacity={0.8}
                style={{
                  width: ITEM_WIDTH,
                  marginBottom: 10,
                  alignItems: 'center',
                }}
                // onPress={() => {
                //   if (Payment_status === '0') {
                //     navigation?.navigate('PaymentSplashScreen');
                //   }
                // }}
              >
                <Image
                  source={{ uri: item.pic }}
                  style={{
                    width: '100%',
                    height: 120,
                    borderRadius: 12,
                    resizeMode: 'cover',
                  }}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={{ paddingHorizontal: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={{
                marginVertical: 12,
                paddingHorizontal: 12,
                fontSize: 26,
                color: 'white',
                fontWeight: 'bold',
              }}
            >
              Yesterday
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
            }}
          >
            {TopCategory1.map((item, index) => (
              <TouchableOpacity
                key={item.key ?? index}
                activeOpacity={0.8}
                style={{
                  width: ITEM_WIDTH,
                  marginBottom: 10,
                  alignItems: 'center',
                }}
                // onPress={() => {
                //   if (Payment_status === '0') {
                //     navigation?.navigate('PaymentSplashScreen');
                //   }
                // }}
              >
                <Image
                  source={{ uri: item.pic }}
                  style={{
                    width: '100%',
                    height: 120,
                    borderRadius: 12,
                    resizeMode: 'cover',
                  }}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={{ paddingHorizontal: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={{
                marginVertical: 12,
                paddingHorizontal: 12,
                fontSize: 26,
                color: 'white',
                fontWeight: 'bold',
              }}
            >
              This Week
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
            }}
          >
            {TopCategory1.map((item, index) => (
              <TouchableOpacity
                key={item.key ?? index}
                activeOpacity={0.8}
                style={{
                  width: ITEM_WIDTH,
                  marginBottom: 10,
                  alignItems: 'center',
                }}
                // onPress={() => {
                //   if (Payment_status === '0') {
                //     navigation?.navigate('PaymentSplashScreen');
                //   }
                // }}
              >
                <Image
                  source={{ uri: item.pic }}
                  style={{
                    width: '100%',
                    height: 120,
                    borderRadius: 12,
                    resizeMode: 'cover',
                  }}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
      <View style={[tailwind('rounded-xl bg-white ml-3 mr-3 mb-3')]}>
        <TouchableOpacity
          style={[tailwind('  items-center py-3 mx-3')]}
          activeOpacity={0.8}
        >
          <Text style={[tailwind('text-black font-bold mr-2 font-20')]}>
            Start 7 day Trial
          </Text>
          <View style={[tailwind(' '), {}]}>
            <Text style={[tailwind('text-black font-medium mr-2 font-13'), {}]}>
              Then 199/month
            </Text>
            {/* <AntDesign name="arrowright" size={20} color="white" /> */}
          </View>
        </TouchableOpacity>
      </View>
      {/* Horizontal FlatList */}
      {/* <FlatList
        horizontal
        data={Data}
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 16, paddingRight: 16 }}
        ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
        renderItem={({ item }) => {
         
        }}
      /> */}
    </View>
  );
}
