import { useState } from "react";
import { api } from "../api/client"; import { endpoints } from "../api/endpoints";
export function useCoach(userId?:string){
  const [messages,setMessages]=useState<{role:"user"|"assistant";content:string}[]>([]);
  const [loading,setLoading]=useState(false);
  const send=async(content:string)=>{
    if(!userId) return;
    setLoading(true); const userMsg={role:"user" as const, content}; setMessages(prev=>[...prev,userMsg]);
    try{ const res=await api<{reply:string}>(endpoints.chat,{method:"POST",body:JSON.stringify({userId,message:content})});
      setMessages(prev=>[...prev,{role:"assistant",content:res.reply}]); } finally { setLoading(false); } };
  return { messages, send, loading };
}