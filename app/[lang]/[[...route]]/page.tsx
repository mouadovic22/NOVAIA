import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {languages,localized,origin,pages,sectors,services,type Lang,type Slug} from "../../../lib/pages";
import {offers} from "../../../lib/offers";
import Tools from "./tools";
type Params=Promise<{lang:Lang;route?:string[]}>;
export const dynamicParams=false;
export function generateStaticParams(){return languages.flatMap(lang=>[{lang,route:[]},...Object.keys(pages).map(key=>({lang,route:[key]}))]);}
function resolve(route:string[]=[]){
 if(route.length===0)return null;
 if(route.length!==1||!Object.hasOwn(pages,route[0]))notFound();
 return route[0] as Slug;
}
export async function generateMetadata({params}:{params:Params}):Promise<Metadata>{
 const {lang,route}=await params, slug=resolve(route), i=lang==="fr"?0:1;
 const paths=localized(slug?"/"+slug:"");
 const base=origin();
 const title=slug?pages[slug][i]+" | NOVAIA":"NOVAIA | Engineering Intelligence. Delivering Impact.";
 const description=slug?pages[slug][i+2]:i===0?"Conseil IA, automatisation et ingénierie digitale en France et en Europe.":"AI consulting, automation and digital engineering for European teams.";
 return {title,description,...(base?{metadataBase:base,alternates:{canonical:paths[lang],languages:paths},openGraph:{title,description,url:paths[lang],locale:i===0?"fr_FR":"en_GB"}}:{}),robots:{index:Boolean(process.env.SITE_URL)&&process.env.VERCEL_ENV!=="preview",follow:true}};
}
export default async function Page({params}:{params:Params}){
 const {lang,route}=await params, slug=resolve(route), i=lang==="fr"?0:1;
 const copy=(fr:string,en:string)=>i===0?fr:en;
 const home="/"+lang, paths=localized(slug?"/"+slug:"");
 const rawBooking=process.env.BOOKING_URL, booking=rawBooking?.startsWith("https://")?rawBooking:null;
 const money=new Intl.NumberFormat(lang,{style:"currency",currency:"EUR",maximumFractionDigits:0});
 const linkCards=(items:readonly Slug[])=><div className="cards">{items.map(key=><Link className="card" key={key} href={home+"/"+key}><h3>{pages[key][i]}</h3><p>{pages[key][i+2]}</p></Link>)}</div>;
 const legal=[process.env.LEGAL_ENTITY,process.env.LEGAL_ADDRESS,process.env.LEGAL_REGISTRATION,process.env.LEGAL_EMAIL];
 return <>
 <a href="#content" className="skip">{copy("Aller au contenu","Skip to content")}</a>
 <header className="frame header"><Link href={home} className="brand"><span aria-hidden="true">N</span> NOVAIA</Link>
 <nav aria-label={copy("Navigation principale","Main navigation")}><Link href={home+"#expertise"}>{copy("Expertises","Expertise")}</Link><Link href={home+"#offres"}>{copy("Offres","Offers")}</Link><Link href={home+"#contact"}>Contact</Link><Link href={paths[i===0?"en":"fr"]} hrefLang={i===0?"en":"fr"}>{i===0?"EN":"FR"}</Link></nav></header>
 <main id="content">
 {slug?<section className="frame section detail"><p className="eyebrow">NOVAIA</p><h1>{pages[slug][i]}</h1><p className="lead">{pages[slug][i+2]}</p>
 {slug==="legal"||slug==="privacy"?<>
 {legal.filter(Boolean).length?<ul>{legal.filter(Boolean).map((value,index)=><li key={index}>{value}</li>)}</ul>:<p>{copy("Identité et coordonnées de l’éditeur en cours de validation.","Publisher identity and contact details are being validated.")}</p>}
 {slug==="legal"?<p>{copy("Hébergement prévu sur Vercel.","Hosting provider planned for this site is Vercel.")}</p>:<p>{copy("Pour exercer vos droits, contactez l’éditeur à l’adresse indiquée dans les mentions légales. Les paramètres de conservation et les destinataires doivent être confirmés avant ouverture du formulaire au public.","To exercise your rights, contact the publisher using the legal notice. Retention settings and recipients must be confirmed before the form opens to the public.")}</p>}
 </>:<Link className="button" href={home+"#contact"}>{copy("Parler de votre projet","Discuss your project")}</Link>}</section>:
 <>
 <section className="hero frame"><div><p className="eyebrow">{copy("Conseil IA · Automatisation · Ingénierie","AI consulting · Automation · Engineering")}</p>
 <h1>{copy("L’IA au service de vos opérations.","Make AI work for your business.")}</h1>
 <p className="lead">{copy("NOVAIA aide les cabinets de conseil et les PME à concevoir, tester et intégrer l’IA dans leurs métiers. Conseil en Europe, ingénierie au Maroc.","NOVAIA helps consulting firms and SMEs design, test and integrate AI into their workflows. European consulting, engineering in Morocco.")}</p>
 <div className="actions"><Link className="button" href={home+"#contact"}>{copy("Parler de votre projet","Discuss your project")}</Link><Link className="button secondary" href={home+"#demo"}>{copy("Voir la démonstration","See the demo")}</Link></div></div>
 <div className="film"><video controls preload="none" playsInline poster="/media/novaia-film-poster.jpg" aria-label={copy("Film de présentation NOVAIA","NOVAIA introductory film")}><source src="/media/novaia-film.mp4" type="video/mp4"/></video><p>Engineering Intelligence. Delivering Impact.</p><details><summary>{copy("Résumé du film","Film summary")}</summary><p>{copy("Le film présente NOVAIA et ses services de conseil, d’automatisation et d’intégration de l’IA.","The film introduces NOVAIA and its AI consulting, automation and integration services.")}</p></details></div></section>
 <section id="expertise" className="section slate"><div className="frame"><h2>{copy("Nos expertises","Our expertise")}</h2>{linkCards(services)}</div></section>
 <section className="section frame"><h2>{copy("Secteurs accompagnés","Who we work with")}</h2>{linkCards(sectors)}</section>
 <section id="offres" className="section dark"><div className="frame"><h2>{copy("Offres et tarifs","Offers and pricing")}</h2>
 <div className="cards">{offers.map(([id,fr,en,price,mode])=><article className="card" key={id}><h3>{copy(fr,en)}</h3><p className="price">{price===null?copy("Sur devis","By quotation"):(mode==="from"?copy("Dès ","From "):"")+money.format(price)+(mode==="month"?copy(" / mois"," / month"):mode==="day"?copy(" / jour"," / day"):"")}</p>{id==="pilot"&&<p>{copy("2 à 3 semaines, avec cadrage, configuration, tests, formation, documentation et 30 jours de support correctif.","2 to 3 weeks, including scoping, configuration, testing, training, documentation and 30 days of corrective support.")}</p>}<Link href={"#devis"}>{copy("Estimer un projet","Estimate a project")}</Link></article>)}</div></div></section>
 <Tools lang={lang} booking={booking}/>
 </>}
 </main>
 <footer className="frame footer"><Link className="brand" href={home}>NOVAIA</Link><span>Engineering Intelligence. Delivering Impact.</span><Link href={home+"/privacy"}>{pages.privacy[i]}</Link><Link href={home+"/legal"}>{pages.legal[i]}</Link></footer>
 </>;
}
