import { createSession, isSameOrigin, json, sessionCookie } from "./_auth.js";
const encoder=new TextEncoder();
async function matchesSecret(input,secret){
  const [a,b]=await Promise.all([
    crypto.subtle.digest("SHA-256",encoder.encode(input)),
    crypto.subtle.digest("SHA-256",encoder.encode(secret)),
  ]);
  const x=new Uint8Array(a),y=new Uint8Array(b);let diff=0;
  for(let i=0;i<x.length;i++)diff|=x[i]^y[i];
  return diff===0;
}
async function ipHash(value){
  const bytes=new Uint8Array(await crypto.subtle.digest("SHA-256",encoder.encode(value)));
  let binary="";for(const b of bytes)binary+=String.fromCharCode(b);
  return btoa(binary).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");
}
export async function onRequestPost({request,env}) {
  if(!isSameOrigin(request))return json({error:"forbidden_origin"},403);
  if(!env.DB)return json({error:"database_binding_missing"},503);
  if(!env.ADMIN_PASSWORD)return json({error:"admin_secret_missing"},503);
  try{
    const key=await ipHash(request.headers.get("CF-Connecting-IP")||"unknown");
    const start=new Date(Date.now()-15*60*1000).toISOString();
    const attempts=await env.DB.prepare("SELECT COUNT(*) AS count FROM admin_login_attempts WHERE ip_hash=? AND attempted_at>? AND succeeded=0")
      .bind(key,start).first();
    if((attempts?.count||0)>=5)return json({error:"too_many_attempts",retryAfterSeconds:900},429);
    let body;try{body=await request.json();}catch{return json({error:"invalid_json"},400);}
    const password=typeof body?.password==="string"?body.password:"";
    const valid=password.length>=16&&password.length<=1024&&await matchesSecret(password,env.ADMIN_PASSWORD);
    await env.DB.prepare("INSERT INTO admin_login_attempts(ip_hash,attempted_at,succeeded) VALUES(?,?,?)")
      .bind(key,new Date().toISOString(),valid?1:0).run();
    if(!valid)return json({error:"invalid_credentials"},401);
    const session=await createSession(env);
    return json({ok:true,expiresAt:session.expiresAt},200,{"set-cookie":sessionCookie(session.token)});
  }catch{return json({error:"internal_error"},500);}
}
