import {NextRequest,NextResponse} from 'next/server';
import {routeFreeRequest} from '@/core/router/free-router';
export async function POST(req:NextRequest){try{const b=await req.json();if(typeof b?.key!=='string'||!Array.isArray(b?.models)||!Array.isArray(b?.messages))return NextResponse.json({error:'Invalid request.'},{status:400});const result=await routeFreeRequest({key:b.key,models:b.models,messages:b.messages,preferred:b.preferred});return NextResponse.json(result);}catch(e:any){return NextResponse.json({error:e?.message||'Routing failed.'},{status:502});}}
