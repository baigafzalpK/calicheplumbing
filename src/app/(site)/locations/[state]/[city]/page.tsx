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
  const titleCandidate1 = `Plumber in ${label} | Local Plumbing Help`;
  const titleCandidate2 = `Plumbers in ${label} | Leaks, Drains & Heaters`;
  const title = titleCandidate1.length <= 60 ? titleCandidate1 : titleCandidate2.length <= 60 ? titleCandidate2 : `Plumber in ${label}`;
  return pageMeta({
    title,
    description: `We connect ${label} homeowners with independent, licensed plumbers for leaks, water heaters, drains and sewer lines. Call (831) 257-8139 or check your ZIP code.`.slice(0, 158),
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
        title={`Plumbers in ${c.name}, ${st.abbr}`}
        lead={<p>{c.intro}</p>}
        facts={[
          "Independent, licensed local plumbers",
          "Written quote from the plumber before work",
          "Emergency calls answered 24/7",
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
            {/* Emergency callout */}
            <div className="rounded-2xl border-l-4 border-amber-500 bg-amber-500/10 p-5 ring-1 ring-amber-500/20">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Plumbing emergency?</p>
                  <p className="mt-1 text-base font-semibold text-ink">
                    Active leak, burst pipe, sewer backup, or no hot water in {c.name}?
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    Shut off the main water valve first, then call. We connect you with an independent, licensed plumber who serves your {c.name} ZIP code; arrival time depends on the plumber's schedule.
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

            {/* What affects the quote (factors only; the plumber sets the price) */}
            <div className="card p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-tint text-teal-deep">
                  <Icon name="check" className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-semibold">What affects the quote in {c.name}</h2>
                  <p className="text-xs text-muted">Caliche is a referral service: the independent plumber you hire sets the price after seeing the job</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                No honest quote is possible before diagnosis, because the same symptom can be a small repair or a bigger one. These are the factors that move a {c.name} quote up or down, and what to ask so two quotes can be compared fairly.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  { factor: "Age of the home", detail: prof ? `Housing age in the covered ZIP codes (see the Census breakdown above) hints at pipe material: galvanized and cast iron in older homes, copper or PEX in newer ones.` : "Older homes are more likely to have galvanized supply pipe and cast iron drains, which can turn a small repair into a bigger job." },
                  { factor: "Pipe material and condition", detail: "Galvanized, polybutylene, pinholed copper and scaled cast iron each change the repair method, the parts needed and how much pipe has to be replaced." },
                  { factor: "Access", detail: "A leak under a slab, inside a finished wall or under a driveway takes more labor to reach than one at an exposed fixture or cleanout." },
                  { factor: "Permits and code items", detail: c.permits ? `Water heater swaps, repipes, sewer replacements and gas work in ${c.name} usually need permits and inspection; whether they are included should be in the written quote.` : "Water heater swaps, repipes, sewer replacements and gas work usually need permits and inspection; whether they are included should be in the written quote." },
                  { factor: "Parts and equipment", detail: "Tank size and fuel, valve and fixture quality, and whether code items like an expansion tank or pan are needed all change the parts side of the quote." },
                  { factor: "Timing", detail: "After-hours and weekend emergency work, and jobs that cannot wait for parts to be ordered, generally cost more than scheduled weekday work." },
                ].map((item) => (
                  <div key={item.factor} className="rounded-xl border border-line p-3.5 bg-canvas/40">
                    <span className="text-sm font-semibold">{item.factor}</span>
                    <p className="mt-1 text-xs text-muted">{item.detail}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm text-muted">
                Read the factor guides before you call: <Link href={routes.guide("what-affects-a-plumbers-quote")} className="link">what affects a plumber&apos;s quote</Link>,{" "}
                <Link href={routes.guide("water-heater-replacement-cost-factors")} className="link">water heater replacement cost factors</Link>,{" "}
                <Link href={routes.guide("drain-cleaning-cost-factors")} className="link">drain cleaning cost factors</Link>,{" "}
                <Link href={routes.guide("sewer-line-repair-cost-factors")} className="link">sewer line repair cost factors</Link> and{" "}
                <Link href={routes.guide("emergency-plumber-cost-factors")} className="link">emergency plumber cost factors</Link>.
              </p>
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
                { term: "How it works", detail: "Referral service: independent local plumbers quote and do the work" },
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
