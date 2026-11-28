export type ProviderId='groq'|'openrouter'|'nvidia'|'cohere';
export type Message={role:'system'|'user'|'assistant',content:string};
export type RouteResult={answer:string,provider:ProviderId,model:string,attempts:number};
const URLS:Record<ProviderId,string>={groq:'https://api.groq.com/openai/v1/chat/completions',openrouter:'https://openrouter.ai/api/v1/chat/completions',nvidia:'https://integrate.api.nvidia.com/v1/chat/completions',cohere:'https://api.cohere.com/v2/chat'};
const GROQ_FREE_ALLOWLIST=['openai/gpt-oss-120b','openai/gpt-oss-20b','qwen/qwen3.8-27b'];
function eligible(p:ProviderId,m:string){if(p==='openrouter')return m.endsWith(':free');if(p==='groq')return GROQ_FREE_ALLOWLIST.includes(m);return false;}
function parse(raw:string):{provider:ProviderId,model:string}|null{const i=raw.indexOf('::');if(i<1)return null;const p=raw.slice(0,i) as ProviderId,m=raw.slice(i+2);if(!(p in URLS)||!m)return null;return {provider:p,model:m};}
export async function routeFreeRequest(input:{key?:string;keys?:Partial<Record<ProviderId,string>>;models:string[];messages:Message[];preferred?:string}):Promise<RouteResult>{
 const queue=[...(input.preferred?[input.preferred]:[]),...input.models.filter(m=>m!==input.preferred)].filter((m,i,a)=>a.indexOf(m)===i).slice(0,8);
 let last='No verified free models available.',attempts=0;
 for(const raw of queue){const candidate=parse(raw);if(!candidate)continue;const {provider,model}=candidate;if(!eligible(provider,model))continue;const key=input.keys?.[provider]||(provider==='openrouter'?input.key:'');if(!key)continue;attempts++;
 try{const headers:Record<string,string>={'Authorization':'Bearer '+key,'Content-Type':'application/json'};if(provider==='openrouter'){headers['HTTP-Referer']='https://github.com/engali2023/ali-promptos';headers['X-Title']='ALI PROMPTOS';}
 const payload={model,messages:input.messages,stream:false};const r=await fetch(URLS[provider],{method:'POST',headers,body:JSON.stringify(payload),signal:AbortSignal.timeout(30000),cache:'no-store'});const d=await r.json().catch(()=>null);
 if(r.ok){const answer=d?.choices?.[0]?.message?.content;if(typeof answer==='string'&&answer.trim())return {answer,provider,model,attempts};last='Empty response. Trying next eligible model.';continue;}
 if(r.status===401){last='Authentication failed for '+provider+'. Check that provider key.';continue;}
 if(r.status===402){last='Provider billing restriction; skipping.';continue;}
 last=r.status===429?'Rate limit. Moving to next eligible model.':r.status>=500?'Provider outage. Moving to next eligible model.':'Model unavailable. Moving to next eligible model.';
 }catch{last='Timeout or connection failure. Moving to next eligible model.';}
 }
 throw new Error(last+' No paid or unverified model was attempted.');
}
