import type { Request, Response } from "express";
import type { TodaySession } from "@core/types";
export async function today(req:Request,res:Response){
  const userId=String(req.query.userId||"");
  if(!userId) return res.status(400).send("userId required");
  const session:TodaySession={
    title:"Upper Strength (Joint-Safe)",
    exercises:[
      { name:"DB Bench Press", rx_sets:3, rx_reps:10, tempo:"2-1-2", rest_s:90, load_hint:"RIR 3", subs:["Machine Press","Incline Push-up"] },
      { name:"One-arm DB Row", rx_sets:3, rx_reps:10, rest_s:90, subs:["Seated Cable Row"] },
      { name:"Half-kneeling Landmine Press", rx_sets:3, rx_reps:8, subs:["Neutral-grip DB Press"] },
      { name:"Band Face Pull", rx_sets:3, rx_reps:12 }
    ],
    finisher:{ name:"Zone 2 walk", time_min:12 },
    est_time_min:32
  };
  return res.json(session);
}