import { useSearchParams } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { MIN_RESPONSES_THRESHOLD } from '@/config/stats';

export interface BelowThresholdRow {
  key: string;
  count: number;
  dinero: number;
  desarrollo: number;
  diversion: number;
}

interface Props {
  /** Column header for the group name, e.g. "Sector". */
  label: string;
  rows: BelowThresholdRow[];
  hasSufficientGroups?: boolean;
}

function fmt(value: number): string {
  return value.toFixed(1);
}

/**
 * Small samples remain inspectable without implying a reliable ranking.
 */
export function BelowThresholdTable({ label, rows, hasSufficientGroups = true }: Props) {
  const [params, setParams] = useSearchParams();
  const columns = [
    { key: 'key', name: label },
    { key: 'dinero', name: 'Dinero' },
    { key: 'desarrollo', name: 'Desarrollo' },
    { key: 'diversion', name: 'Diversión' },
    { key: 'count', name: 'n' },
  ] as const;
  const requestedColumn = params.get('muestraOrden');
  const column = columns.find(c => c.key === requestedColumn)?.key ?? 'key';
  const direction = params.get('muestraDireccion') === 'desc' ? 'desc' : 'asc';
  const handleSort = (key: typeof column) => {
    setParams(previous => {
      const next = new URLSearchParams(previous);
      next.set('muestraOrden', key);
      next.set('muestraDireccion', key === column ? (direction === 'asc' ? 'desc' : 'asc') : (key === 'key' ? 'asc' : 'desc'));
      return next;
    }, { replace: true });
  };
  if (rows.length === 0) return null;

  const sorted = [...rows].sort((a, b) => {
    const difference = column === 'key' ? a.key.localeCompare(b.key, 'es') : a[column] - b[column];
    return (direction === 'asc' ? difference : -difference) || a.key.localeCompare(b.key, 'es');
  });

  return (
    <section className="space-y-2">
      {!hasSufficientGroups && (
        <p className="text-sm text-muted-foreground">
          Ningún grupo llega a {MIN_RESPONSES_THRESHOLD} respuestas en este período; abajo se muestran todas las muestras disponibles.
        </p>
      )}
      <h2 className="text-sm font-medium text-muted-foreground">
        Muestra insuficiente (n&lt;{MIN_RESPONSES_THRESHOLD}) — no comparable
      </h2>
      <p className="text-xs text-muted-foreground">
        Podés ordenar las columnas para explorar los datos. Son muestras pequeñas:
        no permiten comparaciones fiables ni un ranking. n indica la cantidad de respuestas.
      </p>
      <div className="border border-border rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary">
                {columns.map(c => (
                  <th key={c.key} className={`font-medium ${c.key === 'key' ? 'text-left' : 'text-right'}`}
                    aria-sort={column === c.key ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'}>
                    <button type="button" onClick={() => handleSort(c.key)}
                      className="w-full px-4 py-3 hover:bg-secondary/80 transition-colors text-inherit focus-visible:outline focus-visible:outline-2 focus-visible:outline-foreground">
                      {c.name}
                      {column === c.key && (direction === 'asc'
                        ? <ChevronUp aria-hidden="true" className="w-3 h-3 inline ml-1" />
                        : <ChevronDown aria-hidden="true" className="w-3 h-3 inline ml-1" />)}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((r) => (
                <tr key={r.key} className="border-b border-border last:border-0">
                  <td className="px-4 py-3">{r.key}</td>
                  <td className="px-4 py-3 text-right font-mono">{fmt(r.dinero)}</td>
                  <td className="px-4 py-3 text-right font-mono">{fmt(r.desarrollo)}</td>
                  <td className="px-4 py-3 text-right font-mono">{fmt(r.diversion)}</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">{r.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
