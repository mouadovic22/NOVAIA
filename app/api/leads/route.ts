import {offers} from "../../../lib/offers";
export async function POST(request:Request){
 const site=new URL(request.url);
 const sender=request.headers.get("origin");
 const allowed=[site.origin,process.env.SITE_URL,process.env.VERCEL_URL&&"https://"+process.env.VERCEL_URL];
 if(sender&&!allowed.includes(sender))return Response.json({error:"origin"},{status:403});
 if(!request.headers.get("content-type")?.startsWith("application/json"))return Response.json({error:"format"},{status:415});
 const reader=request.body?.getReader();
 if(!reader)return Response.json({error:"invalid"},{status:400});
 const decoder=new TextDecoder();
 let body="",size=0;
 while(true){
  const part=await reader.read();
  if(part.done)break;
  size+=part.value.byteLength;
  if(size>8192){await reader.cancel();return Response.json({error:"size"},{status:413});}
  body+=decoder.decode(part.value,{stream:true});
 }
 let input:unknown;
 try{input=JSON.parse(body+decoder.decode());}catch{return Response.json({error:"invalid"},{status:400});}
 if(!input||typeof input!=="object"||Array.isArray(input))return Response.json({error:"invalid"},{status:400});
 const fields=input as Record<string,unknown>;
 const field=(key:string,max:number)=>typeof fields[key]==="string"?fields[key].trim().slice(0,max):"";
 if(field("website",200))return Response.json({ok:true});
 const lead={id:crypto.randomUUID(),source:"novaia-website",createdAt:new Date().toISOString(),name:field("name",120),email:field("email",254),company:field("company",160),message:field("message",2000),offer:field("offer",40),locale:field("locale",2),consent:true};
 if(!lead.name||!lead.company||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)||lead.message.length<10||!["fr","en"].includes(lead.locale)||fields.consent!==true||(lead.offer&&!offers.some(o=>o[0]===lead.offer)))
  return Response.json({error:"invalid"},{status:400});
 const url=process.env.LEAD_WEBHOOK_URL,token=process.env.LEAD_WEBHOOK_TOKEN;
 if(!url?.startsWith("https://")||!token)return Response.json({error:"unavailable"},{status:503});
 try{
  const result=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify(lead),redirect:"error",signal:AbortSignal.timeout(6000)});
  if(result.ok)return Response.json({ok:true},{status:201});
 }catch{}
 return Response.json({error:"delivery"},{status:502});
}
