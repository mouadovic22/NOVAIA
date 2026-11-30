export const offers=[
 ["diagnostic","Diagnostic IA","AI Diagnostic",790,"fixed"],
 ["pilot","Pilote IA","AI Pilot",2490,"from"],
 ["transformation","Transformation IA","AI Transformation",6900,"fixed"],
 ["partner","Partenaire IA","AI Partner",590,"month"],
 ["training","Formation IA","AI Training",990,"day"],
 ["architecture","Architecture IA","AI Architecture",550,"day"],
 ["rag","RAG avancé","Advanced RAG",5900,"from"],
 ["engineering","Développement sur mesure","Custom engineering",null,"quote"]
] as const;
export function estimate(id:string,units:number){
 const offer=offers.find(item=>item[0]===id);
 return offer?.[3]==null?null:offer[3]*(offer[4]==="day"||offer[4]==="month"?units:1);
}
export function calculate(tasks:number,minutes:number,rate:number,adoption:number,cost:number){
 const hours=tasks*minutes/60*adoption/100;
 const monthly=hours*rate;
 return {hours,monthly,annual:monthly*12-cost,payback:monthly>0?cost/monthly:null};
}
