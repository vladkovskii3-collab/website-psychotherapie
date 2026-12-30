import { json,requireSession } from "./_auth.js";
export async function onRequestGet({request,env}) {
  try{const session=await requireSession(request,env);return json({authenticated:!!session},session?200:401);}
  catch{return json({authenticated:false},500);}
}
