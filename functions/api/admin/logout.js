import { expiredCookie,isSameOrigin,json,requireSession,revokeSession } from "./_auth.js";
export async function onRequestPost({request,env}) {
  if(!isSameOrigin(request))return json({error:"forbidden_origin"},403);
  try{const session=await requireSession(request,env);if(session)await revokeSession(env,session.tokenHash);
    return json({ok:true},200,{"set-cookie":expiredCookie});
  }catch{return json({error:"internal_error"},500,{"set-cookie":expiredCookie});}
}
