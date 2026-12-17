import Link from "next/link";
import { Villa } from "./Villa";
import { HeroSearch } from "@/components/public/HeroSearch";
import "./andes.css";

const paths = [
  "M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7",
  "M4 21V3h11v18M15 9h5v12M2 21h20M8 7h3M8 11h3M8 15h3",
  "M2 13 9 4l5 7 3-4 5 7-10 6zM5 16l6-5 7 5",
  "M3 21h18M6 21V6l12-4v19M10 9h4m-4 4h4m-4 4h4",
  "M4 11v10h16V11M2 9l2-6h16l2 6q-2 5-5 1-3 4-5 0-3 4-5 0-3 4-5-1ZM9 21v-6h6v6",
];

type Option = { value: string; label: string };

export function Intro({ operations, types }: { operations: Option[]; types: Option[] }) {
  return (
    <>
      <section className="na-hero" aria-labelledby="hero-title">
        <div className="na-wrap">
          <div className="na-copy">
            <div className="na-kicker">
              <span /> BIENES RAÍCES EN ECUADOR
            </div>
            <h1 id="hero-title">
              Encuentra
              <br />
              tu <em>lugar.</em>
            </h1>
            <p>
              Compra o alquila en todo Ecuador.
              <br />
              Habla directamente con el agente.
            </p>
          </div>
          <Villa />
          <HeroSearch compactLabels className="na-search" operations={operations} types={types} />
        </div>
      </section>
      <section className="na-browse na-wrap" aria-labelledby="explora-title">
        <div>
          <h2 id="explora-title">Explora por tipo</h2>
          <Link href="/propiedades">
            Ver todas <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="na-types">
          {types.map(({ value, label }, i) => (
            <Link key={value} href={"/propiedades?type=" + value}>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="32"
                height="32"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <path d={paths[i]} />
              </svg>
              {label}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
