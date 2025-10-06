import React,{useState} from "react";
import { View, Text, Alert } from "react-native";
import Field from "../components/Field"; import Card from "../components/Card"; import Button from "../components/Button";
import { theme } from "../theme"; import { api } from "../api/client"; import { endpoints } from "../api/endpoints";
import { useAppStore } from "../store/useAppStore"; import type { UserProfile } from "@core/types";
export default function OnboardingScreen({navigation}:any){
  const setProfile=useAppStore(s=>s.setProfile);
  const [age,setAge]=useState("48"); const [weight,setWeight]=useState("82"); const [days,setDays]=useState("4"); const [loading,setLoading]=useState(false);
  const submit=async()=>{ try{ setLoading(true);
    const payload={age:Number(age),weightKg:Number(weight),goals:["strength","fat loss"],constraints:{kneeOA:false,shoulderImpingement:false,lowBackHistory:true},equipment:["dumbbells_light","bands"],daysPerWeek:Number(days)};
    const profile=await api<UserProfile>(endpoints.onboarding,{method:"POST",body:JSON.stringify(payload)});
    setProfile(profile); navigation.replace("Today");
  }catch(e:any){ Alert.alert("Error",e.message);}finally{ setLoading(false);} };
  return(<View style={{flex:1,padding:16,backgroundColor:theme.bg}}>
    <Text style={{color:theme.text,fontSize:22,fontWeight:"700",marginBottom:12}}>Welcome — let's personalize your plan</Text>
    <Card>
      <Field label="Age" keyboardType="number-pad" value={age} onChangeText={setAge}/>
      <Field label="Weight (kg)" keyboardType="decimal-pad" value={weight} onChangeText={setWeight}/>
      <Field label="Days / week" keyboardType="number-pad" value={days} onChangeText={setDays}/>
      <Button title="Create My Plan" onPress={submit} loading={loading}/>
    </Card>
  </View>);
}