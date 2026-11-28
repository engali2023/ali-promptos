'use client';
import {createContext,useContext,useEffect,useState} from 'react';
export type ProviderKeys={openrouter:string;groq:string;nvidia:string;cohere:string};
type KeyContextType={keys:ProviderKeys;setProviderKey:(provider:keyof ProviderKeys,key:string)=>void;openRouterKey:string;setOpenRouterKey:(key:string)=>void};
const empty:ProviderKeys={openrouter:'',groq:'',nvidia:'',cohere:''};
const KeyContext=createContext<KeyContextType>({keys:empty,setProviderKey:()=>{},openRouterKey:'',setOpenRouterKey:()=>{}});
const STORAGE_KEY='ali-promptos-session-provider-keys';
export function WorkspaceKeyProvider({children}:{children:React.ReactNode}){
 const [keys,setKeys]=useState<ProviderKeys>(empty);const [ready,setReady]=useState(false);
 useEffect(()=>{try{const saved=sessionStorage.getItem(STORAGE_KEY);if(saved){const parsed=JSON.parse(saved);setKeys({...empty,...parsed});}}catch{}setReady(true);},[]);
 useEffect(()=>{if(!ready)return;try{sessionStorage.setItem(STORAGE_KEY,JSON.stringify(keys));}catch{}},[keys,ready]);
 function setProviderKey(provider:keyof ProviderKeys,key:string){setKeys(prev=>({...prev,[provider]:key}));}
 return <KeyContext.Provider value={{keys,setProviderKey,openRouterKey:keys.openrouter,setOpenRouterKey:(key)=>setProviderKey('openrouter',key)}}>{children}</KeyContext.Provider>
}
export function useWorkspaceKey(){return useContext(KeyContext)}
