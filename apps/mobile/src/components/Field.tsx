import React from "react";
import { View, Text, TextInput } from "react-native";
import { theme } from "../theme";
export default function Field({ label, ...props }:{label:string;[k:string]:any;}){
  return (<View style={{marginBottom:12}}>
    <Text style={{color:theme.subtext,marginBottom:6}}>{label}</Text>
    <TextInput placeholderTextColor="#687b92" style={{backgroundColor:"#0f141c",borderColor:"#1d2633",borderWidth:1,borderRadius:theme.radius,color:theme.text,paddingHorizontal:12,paddingVertical:12}} {...props}/>
  </View>);
}