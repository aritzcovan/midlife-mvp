import React,{useState} from "react";
import { View, Text, TextInput, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import Button from "../components/Button"; import Card from "../components/Card"; import { theme } from "../theme";
import { useAppStore } from "../store/useAppStore"; import { useCoach } from "../hooks/useCoach";
export default function ChatScreen(){
  const profile=useAppStore(s=>s.profile); const { messages, send, loading } = useCoach(profile?.id); const [input,setInput]=useState("");
  return(<KeyboardAvoidingView style={{flex:1,backgroundColor:theme.bg}} behavior={Platform.OS==="ios"?"padding":undefined}>
    <ScrollView contentContainerStyle={{padding:16}}>
      <Card>
        <Text style={{color:theme.text,fontWeight:"700",fontSize:18,marginBottom:8}}>Coach</Text>
        {messages.length===0 && <Text style={{color:theme.subtext,marginBottom:8}}>Ask me anything: substitutions for knee pain, quick protein meals, or a 20-min hotel workout.</Text>}
        {messages.map((m,i)=>(<View key={i} style={{marginBottom:8}}>
          <Text style={{color:m.role==="user"?theme.accent:theme.text,fontWeight:m.role==="user"?"600":"400"}}>{m.role==="user"?"You":"Coach"}</Text>
          <Text style={{color:theme.text}}>{m.content}</Text>
        </View>))}
        <View style={{height:10}}/>
        <TextInput value={input} onChangeText={setInput} placeholder="Type your message…" placeholderTextColor="#687b92"
          style={{backgroundColor:"#0f141c",borderColor:"#1d2633",borderWidth:1,borderRadius:12,color:theme.text,paddingHorizontal:12,paddingVertical:10,marginBottom:10}}/>
        <Button title={loading?"Sending…":"Send"} onPress={()=>{ if(input.trim()){ send(input.trim()); setInput(""); } }} loading={loading}/>
      </Card>
    </ScrollView>
  </KeyboardAvoidingView>);
}