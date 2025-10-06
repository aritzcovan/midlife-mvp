export type Constraints = { kneeOA?: boolean; shoulderImpingement?: boolean; lowBackHistory?: boolean; };
export type Equipment = "none"|"bands"|"dumbbells_light"|"dumbbells_heavy"|"machines"|"barbell";
export interface UserProfile { id:string; age:number; weightKg:number; goals:string[]; constraints:Constraints; equipment:Equipment[]; daysPerWeek:number; proteinTargetG:number; }
export interface SessionExercise { name:string; rx_sets:number; rx_reps:string|number; tempo?:string; rest_s?:number; load_hint?:string; subs?:string[]; }
export interface TodaySession { title:string; exercises:SessionExercise[]; finisher?:{name:string; time_min:number}; est_time_min:number; }
