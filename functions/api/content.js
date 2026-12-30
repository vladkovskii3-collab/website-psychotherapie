function json(data,status=200,headers={}){return new Response(JSON.stringify(data),{status,headers:{
 "content-type":"application/json; charset=utf-8","cache-control":"public, max-age=30, stale-while-revalidate=120",...headers
}});}
export async function onRequestGet({request,env}){
 try{
  const site=new URL(request.url).searchParams.get("site");
  if(!["f1","f2","f3","f4"].includes(site))return json({error:"invalid_site"},400);
  if(!env.DB)return json({error:"database_not_configured"},503);
  const row=await env.DB.prepare("SELECT content_json,revision,updated_at FROM finalist_content WHERE site_id=?").bind(site).first();
  return json(row?{site,content:JSON.parse(row.content_json),revision:row.revision,updatedAt:row.updated_at}:{site,content:{},revision:0,updatedAt:null});
 }catch{return json({error:"internal_error"},500);}
}
