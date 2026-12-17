import Link from "next/link";
import { Intro } from "./Intro";
import { toCardProperty } from "@/components/public/listing";
import { PropertyCard } from "@/components/public/PropertyCard";
import { Button } from "@/components/ui/Button";
import { MoreLink } from "@/components/ui/MoreLink";
import { Reveal } from "@/components/ui/Reveal";
import { PROVINCES } from "@/modules/geo/ecuador";
import { OPERATIONS } from "@/modules/properties/domain";
import { provinceSlug, TYPE_PLURAL, type Facet } from "@/modules/properties/landing";
import { listFeatured, PORTAL } from "@/modules/properties/service";

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12";
const SEARCH_VERB = { sale: "Comprar", rent: "Alquilar" } as const;

/** Live listings per province (typed, or derived from the canton), all 24 provinces in order. */
function provinceCounts(facets: Facet[]) {
  const counts = new Map<string, number>();
  for (const f of facets) {
    const p = provinceSlug(f.city, f.province);
    if (p) counts.set(p, (counts.get(p) ?? 0) + f.count);
  }
  return PROVINCES.map((p) => ({ ...p, count: counts.get(p.slug) ?? 0 }));
}

/**
 * Portal home for people looking for a place: search first (every province and city of
 * Ecuador), then entry points by type and province, the newest listings and, last, the
 * invitation for agents to publish.
 */
export async function PortalHome({ facets }: { facets: Facet[] }) {
  const latest = (await listFeatured(PORTAL, 9)).map(toCardProperty);

  const provinces = provinceCounts(facets);
  const withStock = provinces.filter((p) => p.count > 0).sort((a, b) => b.count - a.count);
  return (
    <>
      <Intro
        operations={OPERATIONS.map((value) => ({ value, label: SEARCH_VERB[value] }))}
        types={(["house", "apartment", "land", "office", "commercial"] as const).map((value) => ({
          value,
          label: TYPE_PLURAL[value],
        }))}
      />
      {latest.length > 0 && (
        <section aria-labelledby="recientes-title" className="bg-sand py-20 lg:py-28">
          <div className={container}>
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
              <h2 id="recientes-title" className="font-display text-display-lg text-ink">
                Recién publicadas.
              </h2>
              <MoreLink href="/propiedades">Ver todas las propiedades</MoreLink>
            </div>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
              {latest.map((p, i) => (
                <li key={p.slug}>
                  {i < 3 ? (
                    <PropertyCard
                      property={p}
                      href={`/propiedades/${p.slug}`}
                      preload={i === 0}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  ) : (
                    <Reveal delay={(i % 3) * 80} className="h-full">
                      <PropertyCard
                        property={p}
                        href={`/propiedades/${p.slug}`}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      />
                    </Reveal>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="provincias-title" className="bg-paper py-20 lg:py-28">
        <div className={container}>
          <h2 id="provincias-title" className="font-display text-display-md text-ink">
            Busca por provincia.
          </h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {[...withStock, ...provinces.filter((p) => p.count === 0)].map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/propiedades?province=${p.slug}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-medium text-ink transition-colors duration-300 ease-apple hover:border-line-strong"
                >
                  {p.name}
                  {p.count > 0 ? <span className="text-ink/70">{p.count.toLocaleString("es-EC")}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="agentes-title" className="bg-[#072e30] py-24 text-white lg:py-32">
        <div className={`${container} max-w-4xl text-center`}>
          <p className="text-eyebrow text-[#98f5ce]">Para agentes inmobiliarios</p>
          <h2 id="agentes-title" className="mt-3 font-display text-display-lg text-balance">
            Publica tus propiedades donde la gente las busca.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lead text-pretty text-paper-muted">
            Crea tu cuenta, sube fotos y precios desde el celular y recibe las consultas en tu panel, con tu nombre y tu
            WhatsApp en cada ficha.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
            <Button href="/panel/registro" size="lg" variant="inverse">
              Crea tu cuenta de agente
            </Button>
            <MoreLink href="/panel/ingresar" size="lg" tone="dark">
              Ya tengo cuenta
            </MoreLink>
          </div>
        </div>
      </section>
    </>
  );
}
