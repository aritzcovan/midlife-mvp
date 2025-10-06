import type { Request, Response } from "express";
export async function completeSession(req:Request,res:Response){ return res.json({ ok:true }); }