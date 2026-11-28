export function isFreeVerified(model:unknown):boolean{
 if(!model||typeof model!=='object')return false;
 const m=model as Record<string,unknown>;
 // Fail closed: require explicit zero-cost/free marker from metadata.
 const id=String(m.id??m.name??'').toLowerCase();
 const pricing=m.pricing;
 if(typeof pricing==='object'&&pricing!==null){const p=pricing as Record<string,unknown>;if(p.prompt===0&&p.completion===0)return true;}
 if(m.is_free===true||m.free===true||m.free_model===true)return true;
 return id.endsWith(':free')||id.includes('/free-');
}
export function filterFreeVerified(models:unknown[]):unknown[]{return models.filter(isFreeVerified);}
