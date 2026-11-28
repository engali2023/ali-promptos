import {NextRequest,NextResponse} from 'next/server';
import {PROVIDERS,ProviderId} from '@/core/providers/types';
import {filterCandidates} from '@/core/providers/free-filter';
export async function POST(req:NextRequest){
 try{const b=await req.json();const provider=b?.provider as ProviderId;const key=b?.key;if(!provider||!(provider in PROVIDERS)||typeof key!=='string')return NextResponse.json({error:'Invalid request'},{status:400});
 const d=PROVIDERS[provider];const url=provider==='cohere'?'https://api.cohere.com/v2/models?limit=100':d.modelsEndpoint;
 const r=await fetch(url,{headers:{Authorization:'Bearer '+key},signal:AbortSignal.timeout(12000),cache:'no-store'});if(!r.ok)return NextResponse.json({models:[],message:'Discovery failed; status '+r.status});
 const data=await r.json();const list=Array.isArray(data?.data)?data.data:Array.isArray(data?.models)?data.models:[];
 const candidates=filterCandidates(list,provider);return NextResponse.json({models:candidates,allCount:list.length,freeCount:candidates.length,message:provider==='nvidia'?'Catalog candidates found; pricing/free eligibility is unverified.':'Free-tier candidates found. Catalog metadata may be incomplete; candidates are not enabled for execution without additional verification.',warning:'Catalog metadata may be incomplete. Models are not enabled for execution without additional verification.'});
 }catch{return NextResponse.json({models:[],message:'Model discovery failed.'},{status:200});}}
