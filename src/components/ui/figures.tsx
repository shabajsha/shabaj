import Image from "next/image";
import type { Figure, FigurePair as FigurePairData, ResultTable as ResultTableData } from "@/lib/types";

function Frame({ figure, sizes }: { figure: Figure; sizes: string }) {
  return (
    <div className="overflow-hidden border border-rule bg-raised">
      <Image
        src={figure.src}
        alt={figure.alt}
        width={figure.width}
        height={figure.height}
        sizes={sizes}
        className="aspect-[16/10] h-auto w-full object-contain"
      />
    </div>
  );
}

/** Two images side by side (input and output), with a numbered caption underneath. */
export function FigurePair({ pair, number }: { pair: FigurePairData; number: number }) {
  return (
    <figure>
      <div className="grid gap-4 sm:grid-cols-2">
        {[pair.before, pair.after].map((figure) => (
          <div key={figure.src}>
            <Frame figure={figure} sizes="(min-width: 1024px) 420px, (min-width: 640px) 45vw, 100vw" />
            <p className="label mt-2 text-muted">{figure.caption}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 max-w-2xl text-[0.9rem] leading-relaxed text-ink-soft">
        <span className="label mr-2 text-accent">Fig. {number}</span>
        {pair.caption}
      </figcaption>
    </figure>
  );
}

export function SingleFigure({ figure, sizes }: { figure: Figure; sizes: string }) {
  return (
    <figure>
      <Frame figure={figure} sizes={sizes} />
      <figcaption className="label mt-2 text-muted">{figure.caption}</figcaption>
    </figure>
  );
}

/** A compact numeric table in the style of a paper's results table. */
export function ResultTable({ table }: { table: ResultTableData }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[26rem] border-collapse font-mono text-[0.8rem] tabular-nums">
        <caption className="label mb-3 text-left text-muted">{table.caption}</caption>
        <thead>
          <tr className="border-y border-rule-strong">
            {table.columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={`py-2 pr-4 font-medium text-muted ${index === 0 ? "text-left" : "text-right"}`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]} className="border-b border-rule">
              {row.map((cell, index) => {
                const negative = cell.startsWith("−");
                const isDelta = index >= 3;
                return index === 0 ? (
                  <th key={index} scope="row" className="py-2 pr-4 text-left font-normal text-ink">
                    {cell}
                  </th>
                ) : (
                  <td
                    key={index}
                    className={`py-2 pr-4 text-right ${
                      isDelta ? (negative ? "text-muted" : "text-accent") : "text-ink-soft"
                    }`}
                  >
                    {cell}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
