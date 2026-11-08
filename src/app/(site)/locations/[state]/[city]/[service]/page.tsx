import { permanentRedirect } from "next/navigation";
import { routes } from "@/lib/routes";

// Legacy nested URL. Service + location pages moved to flat URLs on 2026-10-16; this 308s dynamically to the canonical page.
export const dynamicParams = true;

type P = { params: Promise<{ state: string; city: string; service: string }> };

export default async function LegacyCityService({ params }: P) {
  const p = await params;
  permanentRedirect(routes.cityService(p.state, p.city, p.service));
}
