import type { Request, Response } from "express";
import { OnboardingSchema } from "../schemas";
import { proteinTarget } from "@core/utils";
export async function onboarding(req:Request,res:Response){
  const parsed=OnboardingSchema.safeParse(req.body);
  if(!parsed.success) return res.status(400).json(parsed.error.format());
  const id=`user_${Date.now()}`;
  const proteinTargetG=proteinTarget(parsed.data.weightKg,1.8);
  const profile={ id, ...parsed.data, proteinTargetG };
  return res.json(profile);
}