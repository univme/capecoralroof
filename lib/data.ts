import servicesJson from "@/data/services.json";
import locationsJson from "@/data/locations.json";
import resourcesJson from "@/data/resources.json";
import type { RoofingService, ServiceLocation, ResourceArticle } from "@/lib/types";

export const services = servicesJson as RoofingService[];
export const locations = locationsJson as ServiceLocation[];
export const resources = resourcesJson as ResourceArticle[];

export const getService = (slug: string) => services.find((item) => item.slug === slug);
export const getLocation = (slug: string) => locations.find((item) => item.slug === slug);
export const getResource = (slug: string) => resources.find((item) => item.slug === slug);

export const toFaqs = (items: [string, string][]) =>
  items.map(([question, answer]) => ({ question, answer }));
