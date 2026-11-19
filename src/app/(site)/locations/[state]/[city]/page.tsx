import Link from "next/link";
import { notFound } from "next/navigation";
import { getCityPage, getStateView, cityLabel } from "@/lib/geo";
import { getService } from "@/content/services";
import { publishedArticles } from "@/content/articles";
import { indexableCities } from "@/lib/sitemap";
import { localServicesForCity } from "@/lib/localServices";
import { cityServices } from "@/content/locations";
import { eras } from "@/lib/localContent";
import { pageMeta } from "@/lib/seo";
import { routes } from "@/lib/routes";
import { createLinker } from "@/lib/linker";
import { cityNodes, graph, ids, pageGraph } from "@/lib/schema";
import { site, availability } from "@/content/site";
import { Hero } from "@/components/Hero";
import { Chip, FaqList, Glance, JsonLd } from "@/components/ui";
import { Icon } from "@/components/icons";
import { LeadFormBlock } from "@/components/lead/LeadFormBlock";
import { CtaBand } from "@/components/CtaBand";
import { HousingBars } from "@/components/HousingBars";
import { countyForLabel } from "@/lib/counties";
import type { Service } from "@/content/types";

export const dynamicParams = false;
export function generateStaticParams() {
  return indexableCities().map((c) => ({ state: c.stateSlug, city: c.slug }));
}

type P = { params: Promise<{ state: string; city: string }> };

const countyName = (c: string) => (/(County|Parish|Borough|Area|city)$/i.test(c) ? c : `${c} County`);

export async function generateMetadata({ params }: P) {
  const p = await params;
  const c = getCityPage(p.state, p.city)!;
  const label = cityLabel(c);
  const titleCandidate1 = `24/7 Plumber in ${label} | Fast Emergency Service`;
  const titleCandidate2 = `Licensed Plumber in ${label} - 24/7 Service`;
  const title = titleCandidate1.length <= 60 ? titleCandidate1 : titleCandidate2.length <= 60 ? titleCandidate2 : `Plumber in ${label}`;
  return pageMeta({
    title,
    description: `Need a licensed plumber in ${label}? Call (831) 257-8139 for fast 24/7 emergency service, water heater repair, leak detection & drain cleaning. Free upfront quotes!`.slice(0, 158),
    path: routes.city(c.stateSlug, c.slug),
  });
}

export default async function CityPage({ params }: P) {
  const p = await params;
  const c = getCityPage(p.state, p.city);
  const st = getStateView(p.state);
  if (!c || !st) notFound();
  const path = routes.city(st.slug, c.slug);
  const link = createLinker(path);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: routes.locations() },
    { name: st.name, path: routes.state(st.slug) },
    { name: c.name, path },
  ];
  const combos = [
    ...cityServices.filter((cs) => (cs.stateSlug ?? "arizona") === st.slug && cs.citySlug === c.slug),
    ...localServicesForCity(c).map((x) => ({ serviceSlug: x.slug, h1: x.h1 })),
  ];
  const localPages = combos.filter((x) => !c.popularServices.includes(x.serviceSlug));
  const popular = c.popularServices.map(getService).filter(Boolean) as Service[];
  const nearby = c.nearby.map((slug) => getCityPage(st.slug, slug)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const guides = publishedArticles.filter((a) => a.services.some((s) => c.popularServices.includes(s))).slice(0, 3);
  const prof = c.profile;
  const county = c.county ? countyName(c.county) : null;
  const countyPage = countyForLabel(st.slug, c.county);

  return (
    <main id="main">
      <JsonLd
        data={graph(
          pageGraph({
            path,
            name: `Plumber in ${cityLabel(c)}`,
            description: c.intro,
            crumbs,
            faqs: c.faqs,
            about: [ids.place(st.slug, c.slug)],
            extra: cityNodes(c, st.abbr),
          }),
        )}
      />
      <Hero
        crumbs={crumbs}
        eyebrow={`${county ? `${county} · ` : ""}${cityLabel(c)}`}
        title={`24/7 Licensed Plumbers in ${c.name}, ${st.abbr}`}
        lead={<p>{c.intro}</p>}
        facts={[
          "24/7 Emergency Dispatch",
          "Upfront Pricing Guarantee",
          "Licensed & Insured Techs",
          c.areas.length ? `Neighborhoods: ${c.areas.slice(0, 3).join(", ")}` : `${c.zips.length} ZIP codes covered`,
        ]}
        aside={
          <div className="rounded-2xl bg-ink-soft p-6 ring-1 ring-white/10">
            {c.areas.length > 0 ? (
              <>
                <p className="font-serif text-xl font-semibold">Areas in {c.name}</p>
                <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                  {c.areas.map((a) => (
                    <li key={a} className="rounded-full bg-white/10 px-3 py-1.5">{a}</li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="font-serif text-xl font-semibold">ZIP codes we cover in {c.name}</p>
            )}
            <p className="mt-4 text-sm text-white/75">{c.zips.join(", ")}</p>
          </div>
        }
      />
      <section className="py-14">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="min-w-0 space-y-12">
            {/* 24/7 Emergency Dispatch Callout */}
            <div className="rounded-2xl border-l-4 border-amber-500 bg-amber-500/10 p-5 ring-1 ring-amber-500/20">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">24/7 Priority Emergency Dispatch</p>
                  <p className="mt-1 text-base font-semibold text-ink">
                    Active leak, burst pipe, sewer backup, or no hot water in {c.name}?
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    Local on-call technicians are ready to dispatch with 45–90 minute average response time across all {c.name} neighborhoods.
                  </p>
                </div>
                <a
                  href={`tel:${site.phoneE164}`}
                  className="inline-flex shrink-0 items-center justify-center rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-amber-700 transition"
                >
                  Call (831) 257-8139
                </a>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-semibold">{c.name} homes and their plumbing</h2>
              <p className="mt-4 text-lg leading-relaxed">{link(c.housingNotes)}</p>
              {prof && (
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <HousingBars title={`When ${c.name} homes were built`} rows={eras(prof)} note="Share of housing units in the covered ZIP codes. Census ACS 2023 5-year estimates." />
                  <dl className="card divide-y divide-line text-sm">
                    {[
                      ["Residents in covered ZIPs", prof.pop.toLocaleString("en-US")],
                      ["Housing units", prof.units.toLocaleString("en-US")],
                      ...(prof.detached != null ? [["Single-family detached", `${Math.round(prof.detached)}%`]] : []),
                      ...(prof.owner != null ? [["Owner-occupied", `${Math.round(prof.owner)}%`]] : []),
                      ["Heated with utility gas", `${Math.round(prof.heat.gas)}%`],
                      ["Heated with electricity", `${Math.round(prof.heat.electric)}%`],
                      ...(prof.heat.oil >= 3 ? [["Heated with fuel oil", `${Math.round(prof.heat.oil)}%`]] : []),
                      ...(prof.heat.lp >= 3 ? [["Heated with propane", `${Math.round(prof.heat.lp)}%`]] : []),
                    ].map(([t, d]) => (
                      <div key={t} className="flex justify-between gap-4 px-5 py-2.5">
                        <dt>{t}</dt>
                        <dd className="font-semibold tabular-nums">{d}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>

            {/* Transparent Pricing Estimates */}
            <div className="card p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-tint text-teal-deep">
                  <Icon name="check" className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-semibold">Estimated plumbing rates in {c.name}</h2>
                  <p className="text-xs text-muted">Transparent pricing with written quotes before work begins</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Plumbing costs depend on the diagnosis, parts, and whether emergency off-hours service is required. Every technician provides a clear, upfront quote before starting repairs.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  { service: "Drain Cleaning & Clog Clearing", range: "$175 – $375", detail: "Main lines, kitchen sinks, showers & toilet augering" },
                  { service: "Water Heater Repair & Flush", range: "$195 – $485", detail: "Thermostats, heating elements, valves & anode rods" },
                  { service: "Water Heater Replacement", range: "$1,350 – $2,950", detail: "Tank & tankless units with disposal, expansion tank & permit" },
                  { service: "Slab & Hidden Leak Detection", range: "$275 – $650", detail: "Acoustic, electronic & thermal imaging non-destructive scan" },
                  { service: "Sewer Camera Inspection", range: "$185 – $395", detail: "Full HD video recording with root, break & slope evaluation" },
                  { service: "Whole-House Repiping", range: "$3,800 – $8,500+", detail: "PEX or copper conversion with permits & drywall patching" },
                ].map((item) => (
                  <div key={item.service} className="rounded-xl border border-line p-3.5 bg-canvas/40">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{item.service}</span>
                      <span className="text-sm font-bold text-teal-deep tabular-nums whitespace-nowrap">{item.range}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-semibold">What goes wrong in {c.name} homes</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {c.localIssues.map((i) => (
                  <div key={i.title} className="card p-5">
                    <h3 className="font-sans text-lg font-semibold">{i.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{link(i.body)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-semibold">Common calls in {c.name}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {popular.map((s) => {
                  const combo = combos.find((x) => x.serviceSlug === s.slug);
                  return (
                    <li key={s.slug}>
                      <Link href={combo ? routes.cityService(st.slug, c.slug, s.slug) : routes.service(s.slug)} className="card flex items-center gap-3 p-4 font-semibold hover:text-teal-deep">
                        <Icon name="wrench" className="h-5 w-5 text-teal" />
                        {combo ? combo.h1 : s.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {localPages.length > 0 && (
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {localPages.map((x) => (
                    <li key={x.serviceSlug}>
                      <Link href={routes.cityService(st.slug, c.slug, x.serviceSlug)} className="card flex items-center gap-3 p-4 font-semibold hover:text-teal-deep">
                        <Icon name="wrench" className="h-5 w-5 text-teal" />
                        {x.h1}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-4 text-muted">
                Also available in {c.name}: <Link href={routes.emergency()} className="link">emergency plumbing</Link> and{" "}
                <Link href={routes.services()} className="link">every plumbing service</Link>.
              </p>
            </div>

            {c.water && (
              <div className="card p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-tint text-teal-deep">
                    <Icon name="drop" className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-xl font-semibold">Water quality & plumbing impact in {c.name}</h2>
                    <p className="text-xs text-muted">Hardness levels & filtration recommendations</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{link(c.water)}</p>
              </div>
            )}

            {c.permits && (
              <div className="card p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-tint text-teal-deep">
                    <Icon name="shield" className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-xl font-semibold">Permits & code compliance in {c.name}</h2>
                    <p className="text-xs text-muted">Licensed contractor standards & inspection guidelines</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{link(c.permits)}</p>
              </div>
            )}

            <Glance
              title={`${c.name} at a glance`}
              items={[
                ...(county ? [{ term: "County", detail: county }] : []),
                ...(nearby.length ? [{ term: "Nearest covered cities", detail: nearby.map((n) => n.name).join(", ") }] : []),
                { term: "Coverage area", detail: `${c.zips.length} ZIP codes` },
                { term: "Dispatch hours", detail: "24/7 Emergency & scheduled service" },
              ]}
            />

            <FaqList faqs={c.faqs} title={`${c.name} plumbing FAQ`} />

            {guides.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold">Guides for {c.name} homeowners</h2>
                <ul className="mt-4 grid gap-3 md:grid-cols-3">
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <Link href={routes.guide(g.slug)} className="card block p-5 font-semibold hover:text-teal-deep">{g.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="text-2xl font-semibold">Nearby areas</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {nearby.map((n) => (
                  <Chip key={n.slug} href={routes.city(n.stateSlug, n.slug)}>{n.name}</Chip>
                ))}
                {countyPage && <Chip href={routes.county(st.slug, countyPage.slug)}>All of {countyPage.name}</Chip>}
                <Chip href={routes.state(st.slug)}>All of {st.name}</Chip>
              </div>
              {c.alsoCovered && c.alsoCovered.length > 0 && (
                <p className="mt-4 text-sm text-muted">
                  Also covered nearby: {c.alsoCovered.map((a) => `${a.name} (${a.mi} mi)`).join(", ")}.
                </p>
              )}
            </div>
            {c.curated === false && (
              <p className="text-xs text-muted">
                Housing, heating and population figures are US Census Bureau American Community Survey 2023 5-year estimates for the ZIP code areas we cover in {c.name}, so they may include neighboring communities that share those ZIP codes.
              </p>
            )}
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <LeadFormBlock compact />
          </aside>
        </div>
      </section>
      <CtaBand title={`Need a plumber in ${c.name}?`} />
    </main>
  );
}
