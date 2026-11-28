export type ProviderId = 'groq'|'openrouter'|'nvidia'|'cohere';
export type ProviderDefinition = { id:ProviderId; name:string; endpoint:string; keyHeader?:string; modelsEndpoint:string; freeCatalogOnly:boolean };
export const PROVIDERS:Record<ProviderId,ProviderDefinition>={
 groq:{id:'groq',name:'Groq',endpoint:'https://api.groq.com/openai/v1',modelsEndpoint:'https://api.groq.com/openai/v1/models',freeCatalogOnly:true},
 openrouter:{id:'openrouter',name:'OpenRouter',endpoint:'https://openrouter.ai/api/v1',modelsEndpoint:'https://openrouter.ai/api/v1/models',freeCatalogOnly:true},
 nvidia:{id:'nvidia',name:'NVIDIA NIM',endpoint:'https://integrate.api.nvidia.com/v1',modelsEndpoint:'https://integrate.api.nvidia.com/v1/models',freeCatalogOnly:true},
 cohere:{id:'cohere',name:'Cohere',endpoint:'https://api.cohere.com/v2',modelsEndpoint:'https://api.cohere.com/v2/models',freeCatalogOnly:true}
};
