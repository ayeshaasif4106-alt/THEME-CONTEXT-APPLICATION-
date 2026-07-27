import './StatusPill.css';

function StatusPill({ active, activeLabel, inactiveLabel }) {
  return (
    <span className={`status-pill ${active ? 'status-pill--on' : 'status-pill--off'}`}>
      <span className="status-pill__dot" />
      {active ? activeLabel : inactiveLabel}
    </span>
  );
}

export default StatusPill;
