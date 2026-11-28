import {NextRequest,NextResponse} from 'next/server';
import {PROVIDERS,ProviderId} from '@/core/providers/types';
export const runtime='nodejs';
export async function POST(req:NextRequest){
 try{
  const body=await req.json();const provider=body?.provider as ProviderId;const key=body?.key;
  if(!provider||!(provider in PROVIDERS)||typeof key!=='string'||key.trim().length<8)return NextResponse.json({ok:false,error:'Provider and valid API key are required.'},{status:400});
  const def=PROVIDERS[provider];
  const url=provider==='cohere'?'https://api.cohere.com/v2/models?limit=1':def.modelsEndpoint;
  const res=await fetch(url,{headers:{Authorization:'Bearer '+key},signal:AbortSignal.timeout(10000),cache:'no-store'});
  if(!res.ok){return NextResponse.json({ok:false,status:res.status,message:res.status===401?'Invalid API key':res.status===429?'Rate limited': 'Provider check failed'}, {status:200});}
  return NextResponse.json({ok:true,message:'Credential accepted. Free model eligibility is not yet verified.'});
 }catch{return NextResponse.json({ok:false,message:'Connection test timed out or failed.'},{status:200});}
}
