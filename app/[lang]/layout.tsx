import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "../site.css";
import {notFound} from "next/navigation";
import {languages} from "../../lib/pages";
export function generateStaticParams(){return languages.map(lang=>({lang}));}
export const dynamicParams=false;
export default async function Layout({children,params}:{children:React.ReactNode;params:Promise<{lang:string}>}){
 const {lang}=await params;
 if(lang!=="fr" && lang!=="en")notFound();
 return <html lang={lang}><body>{children}</body></html>;
}
