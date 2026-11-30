"use client";
import {useState,type FormEvent} from "react";
import {offers,estimate,calculate} from "../../../lib/offers";
import type {Lang} from "../../../lib/pages";

export default function Tools({lang,booking}:{lang:Lang;booking:string|null}){
 const fr=lang==="fr";
 const t=(a:string,b:string)=>fr?a:b;
 const format=new Intl.NumberFormat(lang,{style:"currency",currency:"EUR",maximumFractionDigits:0});
 const decimal=new Intl.NumberFormat(lang,{maximumFractionDigits:1});
 const [values,setValues]=useState([24,35,65,75,2490]);
 const [offer,setOffer]=useState<string>("pilot");
 const [units,setUnits]=useState(1);
 const [demo,setDemo]=useState(false);
 const [status,setStatus]=useState("");
 const [busy,setBusy]=useState(false);
 const [tasks,minutes,rate,adoption,cost]=values;
 const result=calculate(tasks,minutes,rate,adoption,cost);
 const total=estimate(offer,units);
 const mode=offers.find(item=>item[0]===offer)?.[4];
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  const form=event.currentTarget, data=new FormData(form);
  setBusy(true);
  setStatus("");
  try{
   const response=await fetch("/api/leads",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...Object.fromEntries(data),locale:lang,consent:data.has("consent")})});
   if(!response.ok)throw new Error();
   form.reset();
   setStatus(t("Votre demande a été reçue.","Your inquiry was received."));
  }catch{setStatus(t("Envoi indisponible. Réessayez plus tard.","Submission unavailable. Please try again later."));}
  finally{setBusy(false);}
 }
 return <>
 <section id="devis" className="section slate"><div className="frame dual">
 <div className="card"><h2>{t("Calculateur de ROI","ROI calculator")}</h2>
 {[t("Tâches par mois","Tasks per month"),t("Minutes économisées par tâche","Minutes saved per task"),t("Coût horaire chargé (€)","Fully loaded hourly cost (€)"),t("Adoption (%)","Adoption (%)"),t("Investissement initial (€)","Initial investment (€)")].map((label,index)=><label key={label}>{label}<input type="number" value={values[index]} min={0} max={index===3?100:1000000} onChange={e=>setValues(previous=>previous.map((value,k)=>k===index?Math.min(index===3?100:1000000,Math.max(0,Number(e.target.value))):value))}/></label>)}
 <output>{decimal.format(result.hours)} h · {format.format(result.monthly)} / {t("mois","month")}</output><p>{t("Gain net estimé à 12 mois","Estimated 12-month net gain")} {format.format(result.annual)}. {result.payback!==null&&t("Retour sur investissement en ","Payback in ")+decimal.format(result.payback)+t(" mois."," months.")}</p><p>{t("Estimations hors coûts récurrents. Les résultats dépendent de vos hypothèses.","Estimates exclude recurring costs and depend on your assumptions.")}</p></div>
 <div className="card"><h2>{t("Estimation de devis","Quote estimate")}</h2>
 <label>{t("Offre","Offer")}<select value={offer} onChange={e=>{setOffer(e.target.value);setUnits(1);}}>{offers.map(([id,a,b])=><option key={id} value={id}>{t(a,b)}</option>)}</select></label>
 {(mode==="day"||mode==="month")&&<label>{mode==="day"?t("Nombre de jours","Number of days"):t("Nombre de mois","Number of months")}<input type="number" min={1} max={365} value={units} onChange={e=>setUnits(Math.min(365,Math.max(1,Math.trunc(Number(e.target.value)))))} /></label>}
 <output>{total===null?t("Sur devis","By quotation"):(mode==="from"?t("À partir de ","From "):"")+format.format(total)}</output>
 <p>{t("Estimation indicative. Le périmètre et les conditions sont confirmés dans le devis final.","Indicative estimate. Scope and terms are confirmed in the final quote.")}</p>
 <a className="button" href="#contact">{t("Demander un devis","Request a quote")}</a>
 </div></div></section>
 <section id="demo" className="section frame dual"><div><h2>{t("Agent de proposition","Proposal Agent")}</h2><p>{t("Découvrez comment un brief de cabinet de conseil devient un brouillon de proposition. Toute proposition exige une validation humaine. La démonstration utilise un exemple fictif.","See how a consulting brief becomes a draft proposal. Every proposal requires human approval. This demonstration uses a fictional example.")}</p></div>
 <div className="card"><h3>{t("Brief de démonstration","Sample brief")}</h3><p>{t("Cabinet de 24 consultants. Objectif de réduire le temps passé à rédiger des propositions à partir de comptes rendus.","A 24-consultant firm wants to reduce the time spent drafting proposals from meeting notes.")}</p>
 <button className="button" type="button" onClick={()=>setDemo(!demo)} aria-expanded={demo} aria-controls="sample-result">{demo?t("Masquer le brouillon","Hide draft"):t("Afficher le brouillon","Show draft")}</button>
 <div id="sample-result" aria-live="polite">{demo&&<div className="results"><strong>{t("Brouillon à valider","Draft awaiting approval")}</strong><p>{t("Pilote IA dès 2 490 €. Prévoir 2 à 3 semaines pour tester le flux avec des notes anonymisées. À confirmer avec le client : accès aux modèles, volume de propositions et critères de succès.","AI Pilot from €2,490. Allow 2 to 3 weeks to test the workflow with anonymized notes. Confirm template access, proposal volume and success criteria with the client.")}</p></div>}</div>
 </div></section>
 <section id="contact" className="section slate"><div className="frame dual"><div><h2>{t("Parlons de votre projet","Let’s discuss your project")}</h2><p>{t("Décrivez votre processus et le résultat attendu. Évitez les données confidentielles.","Describe your workflow and expected result. Avoid sharing confidential data.")}</p>{booking&&<a href={booking} className="button secondary">{t("Réserver un rendez-vous","Book a meeting")}</a>}</div>
 <form className="card" onSubmit={submit}><label>{t("Nom","Name")}<input name="name" required maxLength={120} autoComplete="name"/></label><label>{t("E-mail professionnel","Work email")}<input type="email" name="email" required maxLength={254} autoComplete="email"/></label><label>{t("Entreprise","Company")}<input name="company" required maxLength={160} autoComplete="organization"/></label><label>{t("Offre","Offer")}<select name="offer" value={offer} onChange={e=>{setOffer(e.target.value);setUnits(1);}}>{offers.map(([id,a,b])=><option key={id} value={id}>{t(a,b)}</option>)}</select></label><label>{t("Votre besoin","Your requirements")}<textarea name="message" required minLength={10} maxLength={2000} rows={4}/></label><input hidden tabIndex={-1} aria-hidden="true" autoComplete="off" name="website"/><label><input name="consent" type="checkbox" required/> {t("J’accepte le traitement de ces informations pour répondre à ma demande.","I agree to the use of this information to respond to my inquiry.")} <a className="underline" href={"/"+lang+"/privacy"}>{t("Confidentialité","Privacy")}</a></label><button className="button" disabled={busy} type="submit">{busy?t("Envoi…","Sending…"):t("Envoyer la demande","Send inquiry")}</button><p role="status">{status}</p></form></div></section>
 </>;
}
