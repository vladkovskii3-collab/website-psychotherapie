const COOKIE = "__Host-psychotherapie_admin";
const TTL = 8 * 60 * 60;
const encoder = new TextEncoder();
export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: {
    "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers,
  }});
}
export function isSameOrigin(request) {
  const origin = request.headers.get("Origin");
  return !!origin && origin === new URL(request.url).origin;
}
function b64url(bytes) {
  let binary = ""; for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");
}
function fromB64url(value) {
  const normalized=value.replace(/-/g,"+").replace(/_/g,"/");
  return Uint8Array.from(atob(normalized+"=".repeat((4-normalized.length%4)%4)),c=>c.charCodeAt(0));
}
async function digest(value) { return new Uint8Array(await crypto.subtle.digest("SHA-256",encoder.encode(value))); }
export async function verifyPassword(password, encoded) {
  if (typeof encoded !== "string") return false;
  const [scheme, count, saltText, hashText] = encoded.split("$");
  const iterations=Number(count);
  if(scheme!=="pbkdf2-sha256"||!Number.isSafeInteger(iterations)||iterations<100000||iterations>1000000) return false;
  try {
    const key=await crypto.subtle.importKey("raw",encoder.encode(password),"PBKDF2",false,["deriveBits"]);
    const bits=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:fromB64url(saltText),iterations},key,256);
    const actual=new Uint8Array(bits), expected=fromB64url(hashText);
    if(actual.length!==expected.length)return false;
    let diff=0; for(let i=0;i<actual.length;i++)diff|=actual[i]^expected[i];
    return diff===0;
  } catch { return false; }
}
export function getCookie(request) {
  for(const part of (request.headers.get("Cookie")||"").split(";")){
    const i=part.indexOf("="); if(i>=0&&part.slice(0,i).trim()===COOKIE)return part.slice(i+1).trim();
  } return null;
}
export function sessionCookie(token,maxAge=TTL) {
  return `${COOKIE}=${token}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Strict`;
}
export async function createSession(env) {
  const bytes=crypto.getRandomValues(new Uint8Array(32)), token=b64url(bytes), tokenHash=b64url(await digest(token));
  const expiresAt=new Date(Date.now()+TTL*1000).toISOString();
  await env.DB.prepare("INSERT INTO admin_sessions(token_hash,expires_at) VALUES(?,?)").bind(tokenHash,expiresAt).run();
  return {token,tokenHash,expiresAt};
}
export async function requireSession(request,env) {
  const token=getCookie(request); if(!token||!env.DB)return null;
  const tokenHash=b64url(await digest(token));
  const row=await env.DB.prepare("SELECT token_hash FROM admin_sessions WHERE token_hash=? AND expires_at>?")
    .bind(tokenHash,new Date().toISOString()).first();
  return row?{tokenHash}:null;
}
export async function revokeSession(env,hash) {
  await env.DB.prepare("DELETE FROM admin_sessions WHERE token_hash=?").bind(hash).run();
}
export const expiredCookie=sessionCookie("",0);
