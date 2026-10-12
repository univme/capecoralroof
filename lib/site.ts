export const siteConfig = {
 name:"Cape Coral Roof", shortName:"CCR", legalName:"Kancor Companies, LLC",
 url:process.env.NEXT_PUBLIC_SITE_URL || "https://capecoralroof.com",
 domain:"CapeCoralRoof.com",
 phoneDisplay:"(239) 416-3999", phoneHref:"+12394163999",
 email:process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
 tagline:"Built for Florida. Built to Last.",
 descriptor:"Cape Coral Roofing • Powered by Kancor Companies",
 description:"Residential and commercial roofing inquiries in Cape Coral and Southwest Florida, connected directly with Kancor Companies for roofing consultations, repairs, and replacements.",
 disclosure:"CapeCoralRoof.com is a marketing and inquiry website for Kancor Companies, LLC. Roofing services and contracts are provided by Kancor Companies, subject to service availability and project review.",
 areas:["Cape Coral","Fort Myers","North Fort Myers","Pine Island","Matlacha","Estero","Bonita Springs","Lehigh Acres","Naples","Sanibel","Captiva","Port Charlotte","Punta Gorda","Englewood","Babcock Ranch","Alva","LaBelle"],
 licenseReferences:{ publicDisplayApproved:false, referencesProvided:[] }
} as const;
export const primaryNav = [
 {label:"Services",href:"/services"},
 {label:"Commercial",href:"/commercial"},
 {label:"Service Areas",href:"/service-areas"},
 {label:"About Kancor",href:"/about"},
 {label:"Contact",href:"/contact"}
] as const;
