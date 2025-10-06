import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OnboardingScreen from "./screens/OnboardingScreen";
import TodayScreen from "./screens/TodayScreen";
import ChatScreen from "./screens/ChatScreen";
import ProgressScreen from "./screens/ProgressScreen";
import { View, StatusBar } from "react-native";
import { theme } from "./theme";
const Stack=createNativeStackNavigator();
export default function App(){
  return(<View style={{flex:1,backgroundColor:theme.bg}}>
    <StatusBar barStyle="light-content"/>
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerStyle:{backgroundColor:theme.bg},headerTintColor:theme.text}}>
        <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{title:"Midlife Wellness"}}/>
        <Stack.Screen name="Today" component={TodayScreen} options={{title:"Today"}}/>
        <Stack.Screen name="Chat" component={ChatScreen} options={{title:"Coach"}}/>
        <Stack.Screen name="Progress" component={ProgressScreen} options={{title:"Progress"}}/>
      </Stack.Navigator>
    </NavigationContainer>
  </View>);
}