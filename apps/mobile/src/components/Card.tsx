import React from "react";
import { View, ViewProps } from "react-native";
import { theme } from "../theme";
export default function Card({ style, ...rest }: ViewProps) {
  return (<View style={[{backgroundColor:theme.card,borderRadius:theme.radius,padding:16,borderWidth:1,borderColor:"#1d2633"}, style]} {...rest}/>);
}