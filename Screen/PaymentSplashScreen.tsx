import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Platform,
  UIManager,
  LayoutAnimation,
} from 'react-native';
import React, { useRef, useState } from 'react';
import tailwind from '../tailwind';
import assets_manifest from '../sharedComponents/assets_manifest';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import { Portal } from 'react-native-portalize';
import { Modalize } from 'react-native-modalize';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
export default function PaymentSplashScreen() {
  if (
    Platform.OS === 'android' &&
    UIManager.setLayoutAnimationEnabledExperimental
  ) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
  const BottomRef = useRef(null);
  const navigation = useNavigation();
  const Data = {
    name: 'Arivu',
    text: ' UNLOCK ALL VIDEOS',
    free_try: 'Try 7 days for',
    amount: '1',
    min_pack: 'Then ₹199/month',
    Benefits: [
      { name: '10000+ videos' },
      { name: 'New videos daily' },
      { name: 'No Ads' },
    ],
  };
  const faqData = [
    {
      question: 'What is Arivu PLUS?',
      answer:
        'Arivu PLUS is a premium subscription offering extra features and benefits.',
    },
    {
      question: 'How much does Arivu PLUS cost?',
      answer:
        'You can start your trial for ₹1, after that normal subscription charges apply.',
    },
    {
      question: 'What benefits do I get?',
      answer:
        'You’ll get priority support, exclusive content, and personalized recommendations.',
    },
    {
      question: 'Can I cancel anytime?',
      answer:
        'Yes, you can cancel your subscription anytime without extra charges.',
    },
    {
      question: 'Is there a free trial?',
      answer:
        'Yes, the first trial is available for ₹1 which gives you full access for a limited time.',
    },
  ];

  const FAQList = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const toggleExpand = (index: number) => {
      LayoutAnimation.easeInEaseOut(); // Smooth animation
      setActiveIndex(activeIndex === index ? null : index);
    };

    return (
      <View style={tailwind('p-4')}>
        {faqData.map((item, index) => (
          <View key={index} style={[tailwind('mb-4'), {}]}>
            {/* Question */}
            <TouchableOpacity
              style={tailwind('flex-row justify-between items-center py-3')}
              onPress={() => toggleExpand(index)}
            >
              <Text
                style={[tailwind('text-white font-bold text-base flex-1 mr-2')]}
              >
                {item.question}
              </Text>
              <Feather
                name={activeIndex === index ? 'chevron-up' : 'chevron-down'}
                size={20}
                color="white"
              />
            </TouchableOpacity>

            {/* Answer (only show if expanded) */}
            {activeIndex === index && (
              <Text style={[tailwind('text-white text-sm mb-2')]}>
                {item.answer}
              </Text>
            )}
          </View>
        ))}
      </View>
    );
  };
  return (
    <View style={[tailwind('h-full bg-black')]}>
      <ScrollView>
        <TopBar name={Data?.name} navigation={navigation} />
        <View style={[tailwind('mt-5 items-center')]}>
          <Image
            source={assets_manifest?.line}
            style={[tailwind(''), { height: 2, width: '80%' }]}
          />
          <Text
            style={[tailwind('font-bold font-22 py-5 '), { color: '#f2c933' }]}
          >
            {Data?.text}
          </Text>
          <Image
            source={assets_manifest?.line}
            style={[tailwind(''), { height: 2, width: '80%' }]}
          />
        </View>

        <View style={[tailwind('mt-5 py-5  items-center')]}>
          <Text style={[tailwind('font-bold font-36 py-5 text-white '), {}]}>
            {Data?.free_try}
          </Text>
          <Text style={[tailwind('font-bold  text-white '), { fontSize: 100 }]}>
            ₹{Data?.amount}
          </Text>
        </View>

        <View style={[tailwind('items-center py-2')]}>
          <Text style={[tailwind('font-bold font-22 text-white '), {}]}>
            {Data?.min_pack}
          </Text>
          <TouchableOpacity>
            <Text
              style={[tailwind('font-bold font-18 mt-2'), { color: '#43628e' }]}
            >
              Cancel Anytime
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={[
            tailwind('py-5 px-4 items-center '),
            { justifyContent: 'center', alignSelf: 'center' },
          ]}
        >
          {/* Title centered */}
          <Text
            style={[tailwind('font-bold text-white font-20 mb-4 text-center')]}
          >
            Arivu Plus Benefits
          </Text>

          <View style={[tailwind(''), { alignSelf: 'flex-start' }]}>
            {Data?.Benefits?.map((item: any, index: number) => (
              <View
                key={index}
                style={[tailwind('flex-row items-center mb-2')]}
              >
                {/* Icon */}
                <Feather name="check-circle" color="white" size={20} />

                {/* Text */}
                <Text
                  style={[
                    tailwind('font-semibold text-base ml-3'),
                    { color: 'white' },
                  ]}
                >
                  {item?.name}
                </Text>
              </View>
            ))}
          </View>
        </View>
        <View style={[tailwind('mx-3')]}>
          <View style={[tailwind('flex-row items-center')]}>
            <Ionicons
              name="information-circle-outline"
              size={28}
              color={'#999999'}
            />
            <Text style={[tailwind('font-22 ml-2'), { color: '#999999' }]}>
              FAQ
            </Text>
          </View>
          <FAQList />
        </View>
      </ScrollView>
      {/* <View
        style={[
          tailwind('bg-black'),
          { borderTopWidth: 1, borderTopColor: 'gray' },
        ]}
      > */}
      <View
        style={[
          tailwind('flex-row justify-center items-center my-2 flex-wrap'),
        ]}
      >
        <Text style={[tailwind('text-gray text-center')]}>
          Try for 7 days and{'  '}
        </Text>

        <TouchableOpacity
          onPress={() => {
            BottomRef?.current?.open();
          }}
        >
          <Text
            style={[tailwind('text-center font-bold'), { color: '#126cfe' }]}
          >
            cancel
          </Text>
        </TouchableOpacity>

        <Text style={[tailwind('text-gray text-center')]}> anytime</Text>
      </View>

      <LinearGradient
        colors={['#126cfe', '#6d43ed', '#b324e2', '#ff5669', '#fe9e0c']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          tailwind('rounded-xl ml-3 mr-3 mb-3'), // Rounded pill button
          // { paddingHorizontal: 20 },
        ]}
      >
        <TouchableOpacity
          style={[tailwind('flex-row items-center py-3 mx-3')]}
          activeOpacity={0.8}
        >
          <Text style={[tailwind('text-white font-bold mr-2 font-20')]}>
            ₹ 1
          </Text>
          <View style={[tailwind('flex-row '), { marginLeft: 'auto' }]}>
            <Text style={[tailwind('text-white font-bold mr-2 font-20'), {}]}>
              Start Trial
            </Text>
            <AntDesign name="arrowright" size={20} color="white" />
          </View>
        </TouchableOpacity>
      </LinearGradient>
      {/* </View> */}

      <Portal>
        <Modalize
          ref={BottomRef}
          useNativeDriver={true}
          modalTopOffset={100}
          adjustToContentHeight={true}
        >
          <View
            style={[
              tailwind('px-3 py-3 bg-secondary items-center'),
              { borderTopLeftRadius: 10, borderTopRightRadius: 10 },
            ]}
          >
            <View style={[tailwind('bg-black px-3 rounded-full mt-3')]}>
              <AntDesign name="question-circle" color="white" size={30} />
            </View>
            <Text style={[tailwind('text-white font-bold font-22 mt-5')]}>
              How to Cancel ?
            </Text>
            <Text
              style={[
                tailwind('text-white font-medium text-center font-18 mt-5'),
              ]}
            >
              You can cancel Your trail anytime by going to 'My Subscriptions'
              in settting
            </Text>
            <TouchableOpacity
              style={[tailwind('px-3 py-3 bg-white w-full my-5 rounded-xl')]}
              onPress={() => {
                BottomRef?.current.close();
              }}
            >
              <Text
                style={[tailwind('text-black font-18 text-center font-bold')]}
              >
                Okay
              </Text>
            </TouchableOpacity>
          </View>
        </Modalize>
      </Portal>
    </View>
  );
}

export const TopBar = (props: any) => {
  return (
    <View
      style={[
        tailwind('flex-row items-center justify-between px-4 py-3 w-full'),
      ]}
    >
      <View
        style={[
          tailwind(''),
          { width: '65%', alignSelf: 'flex-end', alignItems: 'flex-end' },
        ]}
      >
        <View
          style={[
            tailwind('flex-row items-center border rounded-xl px-3 py-2'),
            { borderColor: '#f2c933' },
          ]}
        >
          <Image
            style={{ height: 40, width: 30, tintColor: '#f2c933' }}
            resizeMode="contain"
            source={assets_manifest?.logo}
          />
          <Text
            style={[tailwind('px-3 text-white font-bold'), { fontSize: 20 }]}
          >
            {props?.name}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={{ width: 40, alignItems: 'flex-end' }}
        onPress={() => {
          props?.navigation?.goBack();
        }}
      >
        <AntDesign name="close" color="white" size="30" />
        {/* <Text style={[tailwind('text-white font-bold'), { fontSize: 26 }]}>
            X
          </Text> */}
      </TouchableOpacity>
    </View>
  );
};
