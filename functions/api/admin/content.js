import {isSameOrigin,json,requireSession} from "./_auth.js";
export async function onRequestPut({request,env}){
 if(!isSameOrigin(request))return json({error:"forbidden_origin"},403);
 try{
  if(!env.DB)return json({error:"database_not_configured"},503);
  if(!await requireSession(request,env))return json({error:"unauthorized"},401);
  const site=new URL(request.url).searchParams.get("site");
  if(!["f1","f2","f3","f4"].includes(site))return json({error:"invalid_site"},400);
  const length=Number(request.headers.get("content-length")||0);if(length>100000)return json({error:"payload_too_large"},413);
  let payload;try{payload=await request.json();}catch{return json({error:"invalid_json"},400);}
  if(!payload?.content||typeof payload.content!=="object"||Array.isArray(payload.content))return json({error:"invalid_content"},400);
  if(!Number.isSafeInteger(payload.expectedRevision)||payload.expectedRevision<0)return json({error:"invalid_revision"},400);
  const serialized=JSON.stringify(payload.content);if(serialized.length>100000)return json({error:"content_too_large"},413);
  const current=await env.DB.prepare("SELECT revision FROM finalist_content WHERE site_id=?").bind(site).first();
  const revision=current?.revision||0;if(revision!==payload.expectedRevision)return json({error:"revision_conflict",currentRevision:revision},409);
  const next=revision+1;
  const results=await env.DB.batch([
   env.DB.prepare("INSERT INTO finalist_content(site_id,content_json,revision,updated_by) VALUES(?,?,?,'admin') "+
    "ON CONFLICT(site_id) DO UPDATE SET content_json=excluded.content_json,revision=excluded.revision,updated_by='admin',updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') "+
    "WHERE finalist_content.revision=?").bind(site,serialized,next,revision),
   env.DB.prepare("INSERT INTO finalist_content_revisions(site_id,revision,content_json,updated_by) "+
    "SELECT site_id,revision,content_json,'admin' FROM finalist_content WHERE site_id=? AND revision=? AND changes()>0").bind(site,next)
  ]);
  if(!results[0]?.meta?.changes){const latest=await env.DB.prepare("SELECT revision FROM finalist_content WHERE site_id=?").bind(site).first();return json({error:"revision_conflict",currentRevision:latest?.revision||0},409);}
  return json({ok:true,site,revision:next});
 }catch{return json({error:"internal_error"},500);}
}
