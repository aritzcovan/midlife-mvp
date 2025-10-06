import React from "react";
import { TouchableOpacity, Text, ActivityIndicator } from "react-native";
import { theme } from "../theme";
export default function Button({ title, onPress, loading=false }:{title:string;onPress:()=>void;loading?:boolean;}){
  return (<TouchableOpacity onPress={onPress} style={{backgroundColor:theme.primary,paddingVertical:14,borderRadius:theme.radius,alignItems:"center"}} disabled={loading}>
    {loading ? <ActivityIndicator color="#00140c"/> : <Text style={{color:"#00140c",fontWeight:"700",fontSize:16}}>{title}</Text>}
  </TouchableOpacity>);
}