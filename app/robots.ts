import type {MetadataRoute} from "next";
import {origin} from "../lib/pages";
export default function robots():MetadataRoute.Robots {
 const base=origin();
 return base&&process.env.SITE_URL&&process.env.VERCEL_ENV!=="preview"
 ?{rules:{userAgent:"*",allow:"/",disallow:"/api/"},sitemap:new URL("/sitemap.xml",base).href}
 :{rules:{userAgent:"*",disallow:"/"}};
}
