import './StatCard.css';

/**
 * Generic metric card — reused for battery, range, temperature, etc.
 * Kept presentation-only so it can be reused for any numeric/label stat.
 */
function StatCard({ label, value, unit, accent = false, footnote }) {
  return (
    <div className={`stat-card ${accent ? 'stat-card--accent' : ''}`}>
      <p className="stat-card__label">{label}</p>
      <p className="stat-card__value">
        {value}
        {unit && <span className="stat-card__unit">{unit}</span>}
      </p>
      {footnote && <p className="stat-card__footnote">{footnote}</p>}
    </div>
  );
}

export default StatCard;
