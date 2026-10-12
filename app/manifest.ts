import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name:"Cape Coral Roof",
    short_name:"CCR",
    description:"Southwest Florida roofing contractor matching and lead generation.",
    start_url:"/",
    display:"standalone",
    background_color:"#090909",
    theme_color:"#d71920",
    icons:[{ src:"/icon", sizes:"512x512", type:"image/png" }]
  };
}
