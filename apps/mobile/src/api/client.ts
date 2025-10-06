const API_URL=process.env.API_URL||"http://localhost:4000";
export async function api<T>(path:string,init?:RequestInit):Promise<T>{
  const res=await fetch(`${API_URL}${path}`,{headers:{"Content-Type":"application/json",...(init?.headers||{})},...init});
  if(!res.ok){const msg=await res.text();throw new Error(`API ${status}: ${msg}`);}  // small placeholder
  return res.json() as Promise<T>;
}