import React  from "react";
import { View,Text } from "react-native";
import tailwind from "../tailwind";
export default function PlusScreen(){
    return(
        <View  style={[tailwind('h-full bg-secondary')]}>
<Text>PlusScreen</Text>
        </View>
    )
}