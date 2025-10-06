import type { Request, Response } from "express";
export async function chat(req:Request,res:Response){
  const { userId, message } = req.body || {};
  if(!userId || !message) return res.status(400).send("userId & message required");
  const reply=chooseReply(message);
  return res.json({ reply });
}
function chooseReply(m:string):string{
  const lower=m.toLowerCase();
  if(lower.includes("knee")||lower.includes("pain")){
    return "Let’s keep it joint-friendly. Swap lunges for step-ups to a low box, focus on slow eccentrics, and keep RIR at 3. If pain persists, stop and consult a clinician.";
  }
  if(lower.includes("protein")){
    return "Aim for ~1.8 g/kg. Split across 3–4 meals with 25–40 g each. Easy wins: Greek yogurt + whey, eggs + turkey, grilled chicken with beans.";
  }
  return "Great work. Today prioritize consistency over intensity—20 minutes at RIR 3 is a win your future self will thank you for.";
}