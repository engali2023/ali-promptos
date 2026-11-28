'use client';
import {createContext,useContext,useEffect,useState} from 'react';
type KeyContextType={openRouterKey:string;setOpenRouterKey:(key:string)=>void};
const KeyContext=createContext<KeyContextType>({openRouterKey:'',setOpenRouterKey:()=>{}});
const STORAGE_KEY='ali-promptos-session-openrouter-key';
export function WorkspaceKeyProvider({children}:{children:React.ReactNode}){
 const [openRouterKey,setOpenRouterKey]=useState('');
 const [ready,setReady]=useState(false);
 useEffect(()=>{try{const saved=sessionStorage.getItem(STORAGE_KEY);if(saved)setOpenRouterKey(saved);}catch{}setReady(true);},[]);
 useEffect(()=>{if(!ready)return;try{if(openRouterKey)sessionStorage.setItem(STORAGE_KEY,openRouterKey);else sessionStorage.removeItem(STORAGE_KEY);}catch{}},[openRouterKey,ready]);
 return <KeyContext.Provider value={{openRouterKey,setOpenRouterKey}}>{children}</KeyContext.Provider>
}
export function useWorkspaceKey(){return useContext(KeyContext)}
