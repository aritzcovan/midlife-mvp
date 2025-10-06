import { z } from "zod";
export const OnboardingSchema=z.object({
  age:z.number().min(18).max(99),
  weightKg:z.number().min(35).max(250),
  goals:z.array(z.string()).min(1),
  constraints:z.object({kneeOA:z.boolean().optional(),shoulderImpingement:z.boolean().optional(),lowBackHistory:z.boolean().optional()}),
  equipment:z.array(z.string()).min(1),
  daysPerWeek:z.number().min(2).max(6)
});
export type OnboardingDTO = z.infer<typeof OnboardingSchema>;
