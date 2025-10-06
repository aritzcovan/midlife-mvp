import React,{useEffect,useState} from "react";
import { View, Text, ScrollView, Alert } from "react-native";
import Card from "../components/Card"; import Button from "../components/Button"; import { theme } from "../theme";
import { api } from "../api/client"; import { endpoints } from "../api/endpoints";
import { useAppStore } from "../store/useAppStore"; import type { TodaySession } from "@core/types";
export default function TodayScreen({navigation}:any){
  const { profile, setToday, today } = useAppStore(); const [loading,setLoading]=useState(false);
  useEffect(()=>{ const run=async()=>{ if(!profile) return; setLoading(true);
    try{ const res=await api<TodaySession>(`${endpoints.today}?userId=${profile.id}`); setToday(res); }
    catch(e:any){ Alert.alert("Error",e.message);} finally{ setLoading(false); } }; run(); },[profile]);
  return(<ScrollView style={{flex:1,backgroundColor:theme.bg,padding:16}}>
    <Text style={{color:theme.text,fontSize:22,fontWeight:"700",marginBottom:8}}>Today’s Session</Text>
    {!today ? <Text style={{color:theme.subtext}}>{loading?"Loading...":"No session"}</Text> :
      <Card>
        <Text style={{color:theme.text,fontSize:18,fontWeight:"700",marginBottom:8}}>{today.title} · ~{today.est_time_min} min</Text>
        {today.exercises.map((ex,i)=>(<View key={i} style={{marginBottom:10}}>
          <Text style={{color:theme.text}}>{i+1}. {ex.name} — {ex.rx_sets}×{ex.rx_reps}</Text>
          {ex.tempo && <Text style={{color:theme.subtext}}>Tempo: {ex.tempo} · Rest: {ex.rest_s ?? 90}s</Text>}
        </View>))}
        {today.finisher && (<Text style={{color:theme.subtext,marginTop:8}}>Finisher: {today.finisher.name} ({today.finisher.time_min} min)</Text>)}
        <View style={{height:12}}/>
        <Button title="Ask Coach" onPress={()=>navigation.navigate("Chat")}/>
      </Card>}
    <View style={{height:12}}/>
    <Button title="View Progress" onPress={()=>navigation.navigate("Progress")}/>
  </ScrollView>);
}