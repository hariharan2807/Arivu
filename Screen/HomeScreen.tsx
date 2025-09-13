import React, { useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import tailwind from '../tailwind';
import { HomeTopBar, MyLoader } from '../sharedComponents';
import { SearchHome1 } from '../assets/icons';
import assets_manifest from '../sharedComponents/assets_manifest';
import { Modalize } from 'react-native-modalize';
import { Portal } from 'react-native-portalize';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const BottomRef = useRef(null);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const TopCategory = [
    { name: 'Arasu Info', pic: assets_manifest?.Aadhar },
    { name: 'English Speaking', pic: assets_manifest?.abc },
    { name: 'Part Time Income', pic: assets_manifest?.dollar },
    { name: 'Youtube', pic: assets_manifest?.youtube },
    { name: 'Instagram', pic: assets_manifest?.instagram },
    { name: 'Finace', pic: assets_manifest?.growth },
    { name: 'Mobile Tricks', pic: assets_manifest?.phone },
    { name: 'Bussiness', pic: assets_manifest?.Bussiness },
    { name: 'Share Market', pic: assets_manifest?.marketshare },
    { name: 'Health', pic: assets_manifest?.cardiogram },
    { name: 'Astralogy', pic: assets_manifest?.astrology },
    { name: 'Editing', pic: assets_manifest?.videoeditor },
    { name: 'FaceBook', pic: assets_manifest?.facebook },
  ];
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
  const numColumns = 4;

  const categoryWithViewAll = useMemo(
    () => [...TopCategory.slice(0, 7), { name: 'View All', isViewAll: true }],
    [],
  );
  const ITEM_WIDTH = (Dimensions.get('window').width - 20) / 3.5;

  const formatData = (data, numColumns) => {
    const items = [...data];
    const fullRows = Math.floor(items.length / numColumns);
    let elementsLastRow = items.length - fullRows * numColumns;
    if (elementsLastRow !== 0) {
      for (let i = elementsLastRow; i < numColumns; i += 1) {
        items.push({ key: `blank-${i}`, empty: true });
      }
    }
    return items;
  };
  const dataForList = formatData(categoryWithViewAll, numColumns);
  const OnPressData = (item: any) => {
    BottomRef?.current.close();
    navigation?.navigate('SingleCategoryScreen', { name: item });
  };
  const Payment_status = '0';
  return (
    <View style={[tailwind('h-full bg-black')]}>
      <ScrollView>
        <HomeTopBar type={0} />
        <TouchableOpacity
          activeOpacity={0.9}
          style={[
            tailwind('px-3 py-3 mx-3 mt-3 rounded-xl flex-row'),
            { borderWidth: 1, borderColor: 'white' },
          ]}
        >
          <SearchHome1 />
          <Text style={[tailwind('text-gray px-3 font-16 font-bold')]}>
            Search Here
          </Text>
        </TouchableOpacity>
        {!loading ? (
          <View>
            <MyLoader from={3} />
            <MyLoader from={3} />
          </View>
        ) : (
          <View style={[/* tailwind(''), */ { paddingHorizontal: 10 }]}>
            <FlatList
              data={dataForList}
              keyExtractor={(item, index) => item.key ?? index.toString()}
              numColumns={numColumns}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => {
                if (item.empty) {
                  return <View style={{ flexBasis: `${100 / numColumns}%` }} />;
                }
                return (
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => {
                      if (Payment_status === '0') {
                        navigation?.navigate('PaymentSplashScreen');
                      } else {
                      }
                    }}
                    style={{
                      flexBasis: `${100 / numColumns}%`,
                      alignItems: 'center',
                      paddingVertical: 10,
                      marginTop: 10,
                    }}
                  >
                    {item.isViewAll ? (
                      <TouchableOpacity
                        onPress={() => {
                          BottomRef?.current?.open();
                        }}
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: 30,
                          backgroundColor: '#444',
                          justifyContent: 'center',
                          alignItems: 'center',
                          borderWidth: 1,
                          borderColor: 'gray',
                        }}
                      >
                        <Text
                          style={{
                            color: '#fff',
                            fontSize: 24,
                            lineHeight: 24,
                          }}
                        >
                          +
                        </Text>
                      </TouchableOpacity>
                    ) : (
                      <Image
                        source={item.pic}
                        style={[
                          tailwind('px-2'),
                          {
                            width: 60,
                            height: 60,
                            borderRadius: 30,
                            borderWidth: 1,
                            borderColor: 'gray',
                          },
                        ]}
                        resizeMode="contain"
                        tintColor={
                          item?.name === 'Arasu Info' ||
                          item?.name === 'English Speaking' ||
                          item?.name === 'Finace'
                            ? 'orange'
                            : undefined
                        }
                      />
                    )}
                    <Text
                      numberOfLines={2}
                      style={[
                        tailwind('text-white mt-2 font-16 text-center'),
                        { width: 70, textAlign: 'center', marginTop: 8 },
                      ]}
                    >
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        )}
        {!loading ? (
          <View>
            <MyLoader from={6} /> <MyLoader from={7} />
          </View>
        ) : (
          <View>
            <View style={[/* tailwind(''), */ { paddingHorizontal: 10 }]}>
              <View style={[tailwind('flex-row items-center')]}>
                <Image
                  style={[
                    tailwind(''),
                    { height: 30, width: 30, resizeMode: 'contain' },
                  ]}
                  source={assets_manifest?.signal}
                  resizeMode="contain"
                />
                <Text
                  style={[tailwind('my-3 px-3 font-26 text-white font-bold')]}
                >
                  Top Videos
                </Text>
              </View>
              <FlatList
                data={TopCategory1}
                keyExtractor={(item, index) => item.key ?? index.toString()}
                numColumns={3}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ padding: 10 }}
                columnWrapperStyle={{
                  justifyContent: 'space-between',
                  width: '100%',
                }}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => {
                      if (Payment_status === '0') {
                        navigation?.navigate('PaymentSplashScreen');
                      }
                    }}
                    style={{
                      width: ITEM_WIDTH,
                      marginBottom: 10,
                      alignItems: 'center',
                    }}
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
                )}
              />
            </View>
          </View>
        )}
      </ScrollView>
      <Portal>
        <Modalize
          ref={BottomRef}
          useNativeDriver={true}
          modalTopOffset={100}
          adjustToContentHeight={true}
        >
          <View style={[tailwind('px-3 py-3 bg-black'), {}]}>
            <TouchableOpacity
              onPress={() => {
                BottomRef?.current.close();
              }}
              style={[tailwind('px-3 py-3'), { marginLeft: 'auto' }]}
            >
              <Text style={[tailwind('font-20 font-bold text-white')]}>X</Text>
            </TouchableOpacity>
            <View style={[/* tailwind(''), */ { paddingHorizontal: 10 }]}>
              <FlatList
                data={TopCategory}
                keyExtractor={(item, index) => item.key ?? index.toString()}
                numColumns={numColumns}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => {
                  if (item.empty) {
                    return (
                      <View style={{ flexBasis: `${100 / numColumns}%` }} />
                    );
                  }
                  return (
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => {
                        OnPressData(item?.name);
                      }}
                      style={{
                        flexBasis: `${100 / numColumns}%`,
                        alignItems: 'center',
                        paddingVertical: 10,
                        marginTop: 10,
                      }}
                    >
                      <Image
                        source={item.pic}
                        style={[
                          tailwind('px-3'),
                          {
                            width: 60,
                            height: 60,
                            borderRadius: 30,
                            borderWidth: 1,
                            borderColor: 'gray',
                          },
                        ]}
                        resizeMode="contain"
                        tintColor={
                          item?.name === 'Arasu Info' ||
                          item?.name === 'English Speaking' ||
                          item?.name === 'Finace'
                            ? 'orange'
                            : undefined
                        }
                      />

                      <Text
                        numberOfLines={2}
                        style={[
                          tailwind('text-white mt-2 font-16 text-center'),
                          { width: 70, textAlign: 'center', marginTop: 8 },
                        ]}
                      >
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          </View>
        </Modalize>
      </Portal>
    </View>
  );
}
