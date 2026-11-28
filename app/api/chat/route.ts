import {NextRequest,NextResponse} from 'next/server';

type Provider = 'groq'|'openrouter'|'nvidia'|'cohere';
const ENDPOINTS:Record<Provider,string>={
 groq:'https://api.groq.com/openai/v1/chat/completions',
 openrouter:'https://openrouter.ai/api/v1/chat/completions',
 nvidia:'https://integrate.api.nvidia.com/v1/chat/completions',
 cohere:'https://api.cohere.com/v2/chat'
};
function freeAllowed(provider:Provider, model:string, meta?:any):boolean {
 // Fail closed: only OpenRouter's explicitly free model suffix is presently verifiable.
 if(provider==='openrouter' && model.endsWith(':free')) return true;
 // Provider catalog listings do not reliably establish current zero-cost inference.
 return false;
}
export async function POST(req:NextRequest){
 try{
  const b=await req.json();
  const provider=b?.provider as Provider, key=b?.key, model=b?.model, messages=b?.messages;
  if(!provider||!(provider in ENDPOINTS)||typeof key!=='string'||!key.trim()||typeof model!=='string'||!Array.isArray(messages)||messages.length===0)
   return NextResponse.json({error:'Invalid request.'},{status:400});
  if(!freeAllowed(provider,model)) return NextResponse.json({error:'Free-only policy: this model/provider combination is not currently verified as explicitly zero-cost. OpenRouter models with the :free suffix are allowed.'},{status:403});
  const payload={model,messages,stream:false};
  const headers:Record<string,string>={'Authorization':'Bearer '+key,'Content-Type':'application/json'};
  if(provider==='openrouter'){headers['HTTP-Referer']='https://github.com/engali2023/ali-promptos';headers['X-Title']='ALI PROMPTOS';}
  const response=await fetch(ENDPOINTS[provider],{method:'POST',headers,body:JSON.stringify(payload),cache:'no-store',signal:AbortSignal.timeout(45000)});
  const data=await response.json().catch(()=>null);
  if(!response.ok){
   const status=response.status;
   return NextResponse.json({error:status===429?'Rate limit reached. Try another model/provider.':status===401?'Authentication failed. Check your key.':status===402?'Provider indicates billing or paid access; blocked.':status>=500?'Provider temporarily unavailable.':'Provider request failed.',status},{status:status===429?429:status===401?401:status===402?403:502});
  }
  const answer=provider==='cohere'?data?.message?.content?.map((x:any)=>x.text||'').join(''):data?.choices?.[0]?.message?.content;
  if(typeof answer!=='string'||!answer.trim())return NextResponse.json({error:'Provider returned an empty response.'},{status:502});
  return NextResponse.json({answer,model,provider});
 }catch{return NextResponse.json({error:'Request failed or timed out. No provider details or credentials were logged.'},{status:502});}
}
