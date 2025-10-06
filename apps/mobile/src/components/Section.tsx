import React from "react";
import { View, Text } from "react-native";
import { theme } from "../theme";
export default function Section({ title, children }:{title:string;children:React.ReactNode;}){
  return (<View style={{marginVertical:8}}>
    <Text style={{color:theme.subtext,marginBottom:8}}>{title}</Text>
    {children}
  </View>);
}