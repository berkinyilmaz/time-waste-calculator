import { useState, useMemo } from 'react';

const LIFE_EXPECTANCY = 80;

const EQUIVALENTS = [
  {
    id: 'books',
    label: 'Books you could read',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
      </svg>
    ),
    calc: (hours) => Math.floor(hours / 6),
    unit: 'books',
  },
  {
    id: 'languages',
    label: 'Languages you could learn',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6" />
      </svg>
    ),
    calc: (hours) => Math.floor(hours / 600),
    unit: 'languages',
  },
  {
    id: 'movies',
    label: 'Movies you could watch',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="2.18" />
        <path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5" />
      </svg>
    ),
    calc: (hours) => Math.floor(hours / 2),
    unit: 'movies',
  },
  {
    id: 'marathon',
    label: 'Marathons you could train for',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="5" r="2" />
        <path d="M10.6 8.5l-3.1 5.5 2.5 1.5-1.5 4.5M13.4 8.5l3.1 5.5-2.5 1.5 1.5 4.5M8 13h8" />
      </svg>
    ),
    calc: (hours) => Math.floor(hours / 500),
    unit: 'marathons',
  },
];

function formatNumber(n) {
  if (n >= 1000) return n.toLocaleString('en-US');
  return n.toString();
}

function formatHours(hours) {
  if (hours >= 8760) {
    const years = (hours / 8760).toFixed(1);
    return { value: years, unit: 'years' };
  }
  if (hours >= 730) {
    const months = (hours / 730).toFixed(1);
    return { value: months, unit: 'months' };
  }
  if (hours >= 24) {
    const days = Math.floor(hours / 24);
    return { value: formatNumber(days), unit: 'days' };
  }
  return { value: hours.toFixed(1), unit: 'hours' };
}

export default function App() {
  const [dailyHours, setDailyHours] = useState(4);
  const [age, setAge] = useState(25);

  const stats = useMemo(() => {
    const perWeek = dailyHours * 7;
    const perYear = dailyHours * 365;
    const yearsLeft = Math.max(0, LIFE_EXPECTANCY - age);
    const lifetime = dailyHours * 365 * yearsLeft;
    const lifetimeYears = lifetime / 8760;
    const percentOfWakingDay = (dailyHours / 16) * 100;

    return { perWeek, perYear, lifetime, lifetimeYears, yearsLeft, percentOfWakingDay };
  }, [dailyHours, age]);

  const lifetimeFmt = formatHours(stats.lifetime);

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">Time Waste Calculator</h1>
        <p className="subtitle">How much of your life are you giving away?</p>
      </header>

      <main className="main">
        {/* Inputs */}
        <div className="card inputCard">
          <div className="inputGroup">
            <div className="inputLabel">
              <span className="label">Daily screen time</span>
              <span className="inputValue">{dailyHours}h / day</span>
            </div>
            <div className="sliderWrap">
              <input
                type="range"
                className="slider"
                min="0.5"
                max="16"
                step="0.5"
                value={dailyHours}
                onChange={(e) => setDailyHours(parseFloat(e.target.value))}
                aria-label="Daily hours on phone"
              />
              <div className="sliderTicks">
                <span>0h</span>
                <span>4h</span>
                <span>8h</span>
                <span>12h</span>
                <span>16h</span>
              </div>
            </div>
          </div>

          <div className="divider" />

          <div className="inputGroup">
            <div className="inputLabel">
              <span className="label">Your age</span>
              <span className="inputValue">{age} years old</span>
            </div>
            <div className="sliderWrap">
              <input
                type="range"
                className="slider"
                min="10"
                max="70"
                step="1"
                value={age}
                onChange={(e) => setAge(parseInt(e.target.value))}
                aria-label="Your age"
              />
              <div className="sliderTicks">
                <span>10</span>
                <span>25</span>
                <span>40</span>
                <span>55</span>
                <span>70</span>
              </div>
            </div>
          </div>

          {/* Waking hours bar */}
          <div className="wakeBar">
            <div className="wakeBarLabel">
              <span>{stats.percentOfWakingDay.toFixed(0)}% of your waking day</span>
            </div>
            <div className="wakeBarTrack">
              <div
                className="wakeBarFill"
                style={{ width: `${Math.min(stats.percentOfWakingDay, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats cascade */}
        <div className="statsGrid">
          <div className="statCard">
            <span className="statEmoji">📅</span>
            <span className="statLabel">Per week</span>
            <span className="statValue">{stats.perWeek.toFixed(0)}</span>
            <span className="statUnit">hours</span>
          </div>
          <div className="statCard">
            <span className="statEmoji">📆</span>
            <span className="statLabel">Per year</span>
            <span className="statValue">{formatNumber(Math.floor(stats.perYear))}</span>
            <span className="statUnit">hours</span>
          </div>
          <div className="statCard accent">
            <span className="statEmoji">⚠️</span>
            <span className="statLabel">Per year in days</span>
            <span className="statValue">{(stats.perYear / 24).toFixed(1)}</span>
            <span className="statUnit">days</span>
          </div>
        </div>

        {/* Big lifetime stat */}
        <div className="card lifetimeCard">
          <div className="lifetimeTop">
            <span className="lifetimeLabel">Lifetime total</span>
            <span className="lifetimeSub">Based on {stats.yearsLeft} years remaining</span>
          </div>
          <div className="lifetimeNumber">
            <span className="lifetimeValue">{lifetimeFmt.value}</span>
            <span className="lifetimeUnit">{lifetimeFmt.unit}</span>
          </div>
          <div className="lifetimeYears">
            That's <strong>{stats.lifetimeYears.toFixed(1)} years</strong> of your life gone to a screen.
          </div>
        </div>

        {/* Equivalents */}
        <div className="card">
          <h2 className="cardTitle">What you could do instead</h2>
          <p className="cardSubtitle">With your yearly {formatNumber(Math.floor(stats.perYear))} hours</p>
          <div className="equivGrid">
            {EQUIVALENTS.map((eq) => {
              const count = eq.calc(stats.perYear);
              return (
                <div key={eq.id} className="equivItem">
                  <div className="equivIcon">{eq.icon}</div>
                  <div className="equivInfo">
                    <span className="equivCount">{formatNumber(count)}</span>
                    <span className="equivLabel">{eq.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <footer className="credit">
        <span>Coded by <a href="https://www.instagram.com/berkindev/" target="_blank" rel="noopener noreferrer">berkindev</a></span>
      </footer>
    </div>
  );
}
