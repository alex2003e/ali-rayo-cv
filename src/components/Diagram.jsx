import { useLang } from '../i18n.jsx';

// Diagrama de flujo en HTML: carriles de nodos unidos por flechas.
// Un nodo { fan: [...] } dibuja varios destinos en paralelo.
// mine = la parte que construyó Ali (resaltada).

function Node({ n, compact }) {
  const { t } = useLang();
  return (
    <span className={`dn k-${n.k}${n.mine ? ' mine' : ''}`}>
      <b>{t(n.t)}</b>
      {!compact && n.s && <small>{t(n.s)}</small>}
    </span>
  );
}

export default function Diagram({ lanes, compact = false, label }) {
  const { t } = useLang();
  const shown = compact ? lanes.slice(0, 1) : lanes;
  return (
    <figure className={`diag${compact ? ' compact' : ''}`} aria-label={label} role={label ? 'img' : undefined} aria-hidden={label ? undefined : 'true'}>
      {shown.map((lane, li) => (
        <div className="lane" key={li}>
          {lane.map((n, i) => (
            <span className="seg" key={i}>
              {i > 0 && <i className="arrow" aria-hidden="true" />}
              {n.fan ? (
                <span className="fan">{n.fan.map((f, j) => <Node key={j} n={f} compact={compact} />)}</span>
              ) : (
                <Node n={n} compact={compact} />
              )}
            </span>
          ))}
        </div>
      ))}
      {!compact && (
        <figcaption className="legend">
          <span><i className="sw mine" />{t({ es: 'Mi parte', en: 'My part' })}</span>
          <span><i className="sw" />{t({ es: 'Resto del sistema', en: 'Rest of the system' })}</span>
        </figcaption>
      )}
    </figure>
  );
}
