import { useState, useCallback, memo } from 'react';
import StatusPill from '../StatusPill/StatusPill.jsx';
import './ControlPanel.css';

const CONTROLS = [
  { key: 'locked', icon: '🔒', label: 'Lock', activeLabel: 'Locked', inactiveLabel: 'Unlocked' },
  { key: 'climate', icon: '❄️', label: 'Climate', activeLabel: 'On', inactiveLabel: 'Off' },
  { key: 'charging', icon: '⚡', label: 'Charge', activeLabel: 'Charging', inactiveLabel: 'Idle' },
];

// A single control row, memoized so toggling one control doesn't
// re-render the others.
const ControlRow = memo(function ControlRow({ config, active, onToggle }) {
  return (
    <div className="control-row">
      <div className="control-row__info">
        <span className="control-row__icon">{config.icon}</span>
        <span className="control-row__label">{config.label}</span>
      </div>
      <div className="control-row__actions">
        <StatusPill active={active} activeLabel={config.activeLabel} inactiveLabel={config.inactiveLabel} />
        <button
          type="button"
          className={`control-row__switch ${active ? 'control-row__switch--on' : ''}`}
          onClick={() => onToggle(config.key)}
          aria-pressed={active}
          aria-label={`Toggle ${config.label}`}
        >
          <span className="control-row__switch-thumb" />
        </button>
      </div>
    </div>
  );
});

function ControlPanel() {
  const [state, setState] = useState({ locked: true, climate: false, charging: false });

  // Stable identity — passed down to memoized rows, so it must not
  // change on every render or the memoization is defeated.
  const handleToggle = useCallback((key) => {
    setState((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  return (
    <div className="control-panel">
      <h2 className="control-panel__title">Controls</h2>
      <div className="control-panel__list">
        {CONTROLS.map((config) => (
          <ControlRow key={config.key} config={config} active={state[config.key]} onToggle={handleToggle} />
        ))}
      </div>
    </div>
  );
}

export default ControlPanel;
