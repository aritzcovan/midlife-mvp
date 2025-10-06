import React from "react";
import { View, Text } from "react-native"; import Card from "../components/Card"; import { theme } from "../theme";
export default function ProgressScreen(){
  return(<View style={{flex:1,backgroundColor:theme.bg,padding:16}}>
    <Text style={{color:theme.text,fontSize:22,fontWeight:"700",marginBottom:8}}>Your Progress</Text>
    <Card>
      <Text style={{color:theme.subtext}}>Streak: 3 days • Sessions this week: 2/4 • Protein avg: 120g/day</Text>
      <Text style={{color:theme.subtext,marginTop:8}}>Tip: Consistency beats intensity. Aim for RIR 2–3 this week.</Text>
    </Card>
  </View>);
}