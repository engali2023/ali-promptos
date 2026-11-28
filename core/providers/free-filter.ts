export function isFreeVerified(model:unknown,provider?:string):boolean{
 if(!model||typeof model!=='object')return false;
 const m=model as Record<string,unknown>;
 const id=String(m.id??m.name??'').toLowerCase();
 const pricing=m.pricing;
 if(typeof pricing==='object'&&pricing!==null){const p=pricing as Record<string,unknown>;if(p.prompt===0&&p.completion===0)return true;}
 if(m.is_free===true||m.free===true||m.free_model===true)return true;
 if(id.endsWith(':free')||id.includes('/free-'))return true;
 // Groq's free tier is not consistently exposed in catalog metadata.
 if(provider==='groq'&&['openai/gpt-oss-120b','openai/gpt-oss-20b','qwen/qwen3.8-27b'].includes(id))return true;
 return false;
}
export function filterFreeVerified(models:unknown[],provider?:string):unknown[]{return models.filter(m=>isFreeVerified(m,provider));}
export function filterCandidates(models:unknown[],provider?:string):unknown[]{
 const free=filterFreeVerified(models,provider);
 // NVIDIA catalog doesn't consistently expose pricing/free flags. Show its catalog
 // as unverified candidates, explicitly not certified free or executable.
 if(provider==='nvidia')return models;
 return free;
}