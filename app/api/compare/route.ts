import {NextRequest,NextResponse} from 'next/server';
const endpoint='https://openrouter.ai/api/v1/chat/completions';
export async function POST(req:NextRequest){
 try{
  const b=await req.json();
  if(typeof b?.key!=='string'||!Array.isArray(b?.models)||typeof b?.prompt!=='string'||!b.prompt.trim())return NextResponse.json({error:'Invalid request.'},{status:400});
  const modelInput=b.models as unknown[];
  const models=[...new Set(modelInput.filter((m):m is string=>typeof m==='string'&&m.endsWith(':free')))].slice(0,3);
  if(models.length<2)return NextResponse.json({error:'Enter at least two explicitly :free model IDs.'},{status:400});
  const results=await Promise.all(models.map(async(model:string)=>{
   try{
    const r=await fetch(endpoint,{method:'POST',headers:{Authorization:'Bearer '+b.key,'Content-Type':'application/json','HTTP-Referer':'https://github.com/engali2023/ali-promptos','X-Title':'ALI PROMPTOS Compare'},body:JSON.stringify({model,messages:[{role:'user',content:b.prompt}]}),signal:AbortSignal.timeout(30000),cache:'no-store'});
    if(!r.ok)return {model,error:r.status===429?'Rate limit':r.status===401?'Invalid key':'Unavailable (blocked or error)'};
    const d=await r.json();return {model,answer:d?.choices?.[0]?.message?.content||'No response'};
   }catch{return {model,error:'Timeout or network error'};}
  }));
  return NextResponse.json({results});
 }catch{return NextResponse.json({error:'Comparison failed.'},{status:502});}
}