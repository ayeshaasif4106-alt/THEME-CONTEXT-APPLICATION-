import Header from './components/Header/Header.jsx';
import StatCard from './components/StatCard/StatCard.jsx';
import ControlPanel from './components/ControlPanel/ControlPanel.jsx';
import Loader from './components/Loader/Loader.jsx';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { useVehicleStats } from './hooks/useVehicleStats.js';
import './App.css';

function Dashboard() {
  const { data, loading, error, refetch } = useVehicleStats();

  if (loading) return <Loader label="Fetching live stats…" />;

  if (error) {
    return (
      <div className="dashboard__error">
        <p>{error.message}</p>
        <button className="dashboard__retry" onClick={refetch}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <main className="dashboard">
      <section className="dashboard__stats">
        <StatCard label="Battery" value={data.battery} unit="%" accent />
        <StatCard label="Range" value={data.range} unit="km" />
        <StatCard label="Cabin Temp" value={data.temperature} unit="°C" />
        <StatCard label="Speed" value={data.speed} unit="km/h" footnote="Parked" />
      </section>
      <section className="dashboard__panel">
        <ControlPanel />
      </section>
    </main>
  );
}

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <Header />
        <ErrorBoundary>
          <Dashboard />
        </ErrorBoundary>
      </div>
    </ThemeProvider>
  );
}

export default App;
