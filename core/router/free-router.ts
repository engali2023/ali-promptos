export type ProviderId='groq'|'openrouter'|'nvidia'|'cohere';
export type Candidate={provider:ProviderId,model:string,freeVerified:boolean,reason:string};
export type Message={role:'system'|'user'|'assistant',content:string};
export type RouteResult={answer:string,provider:ProviderId,model:string,attempts:number};
const OPENROUTER='https://openrouter.ai/api/v1/chat/completions';
const ALLOW=(provider:ProviderId,model:string)=>provider==='openrouter'&&model.endsWith(':free');
export async function routeFreeRequest(input:{key:string;models:string[];messages:Message[];preferred?:string}):Promise<RouteResult>{
 const queue=[...(input.preferred?[input.preferred]:[]),...input.models.filter(m=>m!==input.preferred)].filter((m,i,a)=>a.indexOf(m)===i).slice(0,6);
 let last='No verified free models available.';
 let attempts=0;
 for(const model of queue){
  if(!ALLOW('openrouter',model))continue;
  attempts++;
  try{
   const r=await fetch(OPENROUTER,{method:'POST',headers:{Authorization:'Bearer '+input.key,'Content-Type':'application/json','HTTP-Referer':'https://github.com/engali2023/ali-promptos','X-Title':'ALI PROMPTOS'},body:JSON.stringify({model,messages:input.messages}),signal:AbortSignal.timeout(30000),cache:'no-store'});
   if(r.ok){const d=await r.json();const answer=d?.choices?.[0]?.message?.content;if(typeof answer==='string'&&answer.trim())return {answer,provider:'openrouter',model,attempts};last='Empty provider response';continue;}
   if(r.status===401||r.status===402){last=r.status===401?'Invalid API key.':'Billing or paid access indicated; fail-closed.';break;}
   last=r.status===429?'Rate limit. Moving to next model.':r.status>=500?'Provider outage. Moving to next model.':'Model unavailable. Moving to next model.';
  }catch{last='Timeout or connection failure. Moving to next model.';}
 }
 throw new Error(last+' No paid or unverified model was attempted.');
}