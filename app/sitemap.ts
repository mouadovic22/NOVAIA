import type {MetadataRoute} from "next";
import {pages,languages,localized,origin} from "../lib/pages";
export default function sitemap():MetadataRoute.Sitemap {
 const base=origin(); if(!base)return [];
 return ["",...Object.keys(pages).map(slug=>"/"+slug)].flatMap(slug=>{
  const routes=localized(slug);
  const alternates={fr:new URL(routes.fr,base).href,en:new URL(routes.en,base).href};
  return languages.map(lang=>({url:alternates[lang],alternates:{languages:alternates}}));
 });
}
