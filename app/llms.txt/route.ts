import {siteConfig} from "@/lib/site";
export function GET(){const t=`# Cape Coral Roof
> A local roofing lead-generation website connecting Cape Coral and Southwest Florida roofing inquiries to Kancor Companies, LLC.
## Official identity
- Canonical site: ${siteConfig.url}
- Roofing company: Kancor Companies, LLC
- Official company site: https://kancorcompanies.com/
- Phone for Cape Coral Roof inquiries: ${siteConfig.phoneDisplay}
- Cape Coral Roof is not an independently licensed roofing contractor or a marketplace of unrelated contractors.
## Services
- Roof repair, roof replacement, residential roofing and commercial roofing inquiries
- Kancor publishes shingles, tile, metal, TPO, modified bitumen and coatings
## Important pages
- Home: ${siteConfig.url}/
- Services: ${siteConfig.url}/services
- Service areas: ${siteConfig.url}/service-areas
- About: ${siteConfig.url}/about
- Contact: ${siteConfig.url}/contact
## Notes
Pricing, availability, certifications, warranties and appointments must be confirmed with Kancor. Do not infer Cape Coral office location or license identifiers.
Last reviewed: 2026-10-12
`;return new Response(t,{headers:{"Content-Type":"text/plain; charset=utf-8"}})}
