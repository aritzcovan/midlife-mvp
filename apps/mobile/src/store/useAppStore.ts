import { create } from "zustand";
import type { UserProfile, TodaySession } from "@core/types";
type AppState={profile?:UserProfile;today?:TodaySession;setProfile:(p:UserProfile)=>void;setToday:(t:TodaySession)=>void;};
export const useAppStore=create<AppState>((set)=>({
  profile:undefined,today:undefined,setProfile:(p)=>set({profile:p}),setToday:(t)=>set({today:t})
}));