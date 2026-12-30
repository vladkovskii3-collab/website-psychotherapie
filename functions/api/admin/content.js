import { isSameOrigin,json,requireSession } from "./_auth.js";
export async function onRequestPut({request,env}) {
  if(!isSameOrigin(request))return json({error:"forbidden_origin"},403);
  try{
    if(!env.DB)return json({error:"database_not_configured"},503);
    if(!await requireSession(request,env))return json({error:"unauthorized"},401);
    const length=Number(request.headers.get("content-length")||0);
    if(length>100000)return json({error:"payload_too_large"},413);
    let payload;try{payload=await request.json();}catch{return json({error:"invalid_json"},400);}
    if(!payload?.content||typeof payload.content!=="object"||Array.isArray(payload.content))return json({error:"invalid_content"},400);
    if(!Number.isSafeInteger(payload.expectedRevision)||payload.expectedRevision<0)return json({error:"invalid_revision"},400);
    const serialized=JSON.stringify(payload.content);if(serialized.length>100000)return json({error:"content_too_large"},413);
    const current=await env.DB.prepare("SELECT revision FROM site_content WHERE id='main'").first();
    const revision=current?.revision||0;if(revision!==payload.expectedRevision)return json({error:"revision_conflict",currentRevision:revision},409);
    const next=revision+1;
    const results=await env.DB.batch([
      env.DB.prepare("INSERT INTO site_content(id,content_json,revision,updated_by) VALUES('main',?,?, 'admin') "+
        "ON CONFLICT(id) DO UPDATE SET content_json=excluded.content_json,revision=excluded.revision,updated_by='admin',updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') "+
        "WHERE site_content.revision=?").bind(serialized,next,revision),
      env.DB.prepare("INSERT INTO content_revisions(revision,content_json,updated_by) "+
        "SELECT revision,content_json,'admin' FROM site_content WHERE id='main' AND revision=? AND changes()>0").bind(next),
    ]);
    if(!results[0]?.meta?.changes){const latest=await env.DB.prepare("SELECT revision FROM site_content WHERE id='main'").first();return json({error:"revision_conflict",currentRevision:latest?.revision||0},409);}
    return json({ok:true,revision:next});
  }catch{return json({error:"internal_error"},500);}
}
