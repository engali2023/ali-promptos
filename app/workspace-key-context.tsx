'use client';
import {createContext,useContext,useState} from 'react';
type KeyContextType={openRouterKey:string;setOpenRouterKey:(key:string)=>void};
const KeyContext=createContext<KeyContextType>({openRouterKey:'',setOpenRouterKey:()=>{}});
export function WorkspaceKeyProvider({children}:{children:React.ReactNode}){const [openRouterKey,setOpenRouterKey]=useState('');return <KeyContext.Provider value={{openRouterKey,setOpenRouterKey}}>{children}</KeyContext.Provider>}
export function useWorkspaceKey(){return useContext(KeyContext)}
