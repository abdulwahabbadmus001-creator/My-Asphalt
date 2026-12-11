import {
  Award,
  Download,
  Flag,
  Gamepad2,
  Gauge,
  Music,
  Settings,
  SlidersHorizontal,
  Trophy,
  UserRound,
  Volume2,
  VolumeX,
  Wifi,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import {
  CAR_CATALOG,
  computeCarPerformance,
  DRIVER_CATALOG,
  TRACK_CATALOG,
  TRACK_ORDER,
} from '../game/catalog';
import { generateDailyChallenge } from '../game/dailyChallenge';
import type {
  GamepadStatus,
  GraphicsQuality,
  PlayerProfile,
  RaceMode,
  TrackId,
  WeatherTimeOfDay,
} from '../game/types';

interface TitleScreenProps {
  profile: PlayerProfile;
  selectedQuickTrack: TrackId;
  selectedQuickMode: RaceMode;
  selectedWeather: WeatherTimeOfDay;
  ghostImportMsg: string;
  gamepadStatus: GamepadStatus;
  onSelectQuickTrack: (trackId: TrackId) => void;
  onSelectQuickMode: (mode: RaceMode) => void;
  onSelectWeather: (weather: WeatherTimeOfDay) => void;
  onImportGhostCode: (code: string) => void;
  onPlayerNameChange: (name: string) => void;
  onQuickRace: () => void;
  onOpenCareer: () => void;
  onOpenMultiplayer: () => void;
  onOpenGarage: () => void;
  onOpenDrivers: () => void;
  onOpenLicense: () => void;
  onStartDailyChallenge: () => void;
  onRandomizedQuickRace: () => void;
  onToggleMute: () => void;
  onToggleMusic: () => void;
  onToggleQuality: (q: GraphicsQuality) => void;
  canInstallPwa: boolean;
  onInstallPwa: () => void;
}

const TRACK_SHORT_NAMES: Record<TrackId, string> = {
  coastal: 'Marina Coast',
  desert: 'Red Canyon',
  night: 'Cyber Metro',
  alpine: 'Alpine Peak',
  desert_dunes: 'Sahara Dunes',
  market_side: 'Market Road',
  container_port: 'Atlantic Port',
  rainforest_highway: 'Rainforest Hwy',
};

const MODE_LABELS: Partial<Record<RaceMode, string>> = {
  quick: 'Race',
  elimination: 'Elimination',
  rampage: 'Rampage',
  pursuit: 'Pursuit',
};

const WEATHER_LABELS: Record<WeatherTimeOfDay, string> = {
  noon: 'Noon',
  sunset: 'Sunset',
  storm: 'Storm',
};

const MODE_OPTIONS: RaceMode[] = ['quick', 'elimination', 'rampage', 'pursuit'];
const WEATHER_OPTIONS: WeatherTimeOfDay[] = ['noon', 'sunset', 'storm'];
const QUALITY_OPTIONS: GraphicsQuality[] = ['low', 'medium', 'high', 'ultra'];

export function TitleScreen({
  profile,
  selectedQuickTrack,
  selectedQuickMode,
  selectedWeather,
  ghostImportMsg,
  gamepadStatus,
  onSelectQuickTrack,
  onSelectQuickMode,
  onSelectWeather,
  onImportGhostCode,
  onPlayerNameChange,
  onQuickRace,
  onOpenCareer,
  onOpenMultiplayer,
  onOpenGarage,
  onOpenDrivers,
  onOpenLicense,
  onStartDailyChallenge,
  onRandomizedQuickRace,
  onToggleMute,
  onToggleMusic,
  onToggleQuality,
  canInstallPwa,
  onInstallPwa,
}: TitleScreenProps) {
  const [setupOpen, setSetupOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [ghostInput, setGhostInput] = useState('');
  const car = CAR_CATALOG[profile.selectedCarId] ?? CAR_CATALOG.civic_gt;
  const driver = DRIVER_CATALOG[profile.selectedDriverId] ?? DRIVER_CATALOG.rookie;
  const tools = profile.equippedTools[profile.selectedCarId] ?? [];
  const perf = computeCarPerformance(
    profile.selectedCarId,
    profile.upgrades[profile.selectedCarId],
    tools,
    driver.perks
  );
  const daily = generateDailyChallenge();
  const setupSummary = `${TRACK_SHORT_NAMES[selectedQuickTrack].toUpperCase()} • ${MODE_LABELS[
    selectedQuickMode
  ]?.toUpperCase()} • ${WEATHER_LABELS[selectedWeather].toUpperCase()}`;

  const closeSetup = () => setSetupOpen(false);

  return (
    <div className="title-lobby pointer-events-none fixed inset-0 z-10 flex flex-col justify-between overflow-hidden">
      <header className="title-header pointer-events-auto flex items-start justify-between gap-3">
        <div className="title-brand select-none">
          <h1 className="font-display text-[clamp(1.45rem,3.2vw,3.15rem)] font-black italic uppercase leading-none tracking-[0.04em] text-white">
            MY <span className="text-cyan-300">ASPHALT</span>
          </h1>
          <div className="title-brand-rule mt-1 h-[2px] w-[72%]" />
          <p className="mt-1 hidden text-[9px] font-bold uppercase tracking-[0.24em] text-slate-400 sm:block">
            Street • Stunt • Championship
          </p>
        </div>

        <div className="title-top-controls flex items-center justify-end gap-2">
          {gamepadStatus.connected && (
            <div className="title-status-pill hidden items-center gap-1.5 lg:flex">
              <Gamepad2 className="h-3.5 w-3.5 text-emerald-300" />
              <span>Controller</span>
            </div>
          )}
          <div className="title-stat-pill">
            <span>Bankroll</span>
            <strong className="font-telemetry text-amber-300">
              ${profile.cash.toLocaleString('en-US')}
            </strong>
          </div>
          <div className="title-stat-pill title-cups-pill">
            <span>Cups</span>
            <strong className="font-telemetry text-cyan-200">{profile.trophies.length}/8</strong>
          </div>
          <div className="relative">
            <button
              type="button"
              onClick={() => setSettingsOpen((open) => !open)}
              className="title-icon-button"
              aria-label="Open settings"
              aria-expanded={settingsOpen}
            >
              <Settings className="h-4 w-4" />
              <span className="hidden xl:inline">Settings</span>
            </button>
            {settingsOpen && (
              <div className="settings-popover absolute right-0 top-[calc(100%+0.55rem)] w-[min(19rem,calc(100vw-2rem))] rounded-2xl p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="font-display text-xs font-black uppercase tracking-[0.14em] text-white">
                      Performance
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-400">Graphics & audio</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(false)}
                    className="close-icon-button"
                    aria-label="Close settings"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-1">
                  {QUALITY_OPTIONS.map((quality) => (
                    <button
                      type="button"
                      key={quality}
                      onClick={() => onToggleQuality(quality)}
                      className={`settings-option ${
                        profile.graphicsQuality === quality ? 'is-active' : ''
                      }`}
                    >
                      {quality === 'ultra' ? 'Ultra' : quality}
                    </button>
                  ))}
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button type="button" onClick={onToggleMusic} className="settings-row">
                    <Music className="h-4 w-4 text-fuchsia-300" />
                    <span>Beat {profile.musicEnabled ? 'On' : 'Off'}</span>
                  </button>
                  <button type="button" onClick={onToggleMute} className="settings-row">
                    {profile.muted ? (
                      <VolumeX className="h-4 w-4 text-rose-300" />
                    ) : (
                      <Volume2 className="h-4 w-4 text-cyan-300" />
                    )}
                    <span>{profile.muted ? 'Muted' : 'Audio On'}</span>
                  </button>
                </div>

                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button type="button" onClick={onOpenLicense} className="settings-row">
                    <Award className="h-4 w-4 text-amber-300" />
                    <span>License</span>
                  </button>
                  {canInstallPwa && (
                    <button type="button" onClick={onInstallPwa} className="settings-row">
                      <Download className="h-4 w-4 text-cyan-300" />
                      <span>Install</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <nav className="title-dock pointer-events-auto" aria-label="Main game navigation">
        <button type="button" onClick={() => setSetupOpen(true)} className="dock-card dock-card-wide">
          <span className="dock-card-icon text-cyan-300">
            <Flag className="h-5 w-5" />
          </span>
          <span className="dock-card-copy">
            <small>Track & Mode</small>
            <strong>{setupSummary}</strong>
          </span>
        </button>

        <button type="button" onClick={onOpenGarage} className="dock-card">
          <span className="dock-card-icon text-cyan-300">
            <Wrench className="h-5 w-5" />
          </span>
          <span className="dock-card-copy">
            <small>Garage</small>
            <strong>{car.name}</strong>
            <span className="font-telemetry">{perf.powerRating} PR • {tools.length}/5 Tools</span>
          </span>
        </button>

        <button type="button" onClick={onOpenDrivers} className="dock-card">
          <span className="dock-card-icon text-fuchsia-300">
            <UserRound className="h-5 w-5" />
          </span>
          <span className="dock-card-copy">
            <small>Drivers</small>
            <strong>{driver.name}</strong>
            <span>{driver.perkSummary}</span>
          </span>
        </button>

        <button type="button" onClick={onOpenCareer} className="dock-card dock-card-career">
          <span className="dock-card-icon">
            <Trophy className="h-5 w-5" />
          </span>
          <span className="dock-card-copy">
            <small>Career</small>
            <strong>8 Cups</strong>
            <span>{profile.trophies.length} unlocked</span>
          </span>
        </button>

        <button type="button" onClick={onOpenMultiplayer} className="dock-card">
          <span className="dock-card-icon text-cyan-300">
            <Wifi className="h-5 w-5" />
          </span>
          <span className="dock-card-copy">
            <small>Multiplayer</small>
            <strong>P2P & Ghost</strong>
            <span>Share challenge link</span>
          </span>
        </button>

        <button type="button" onClick={onQuickRace} className="dock-start-button">
          <span>
            <small>Ready to race</small>
            <strong>Start Race</strong>
          </span>
          <Flag className="h-6 w-6" />
        </button>
      </nav>

      {setupOpen && (
        <div className="title-modal-backdrop pointer-events-auto" role="presentation">
          <section
            className="title-modal race-setup-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="race-setup-title"
          >
            <header className="title-modal-header">
              <div>
                <p className="font-display text-[10px] font-black uppercase tracking-[0.22em] text-cyan-300">
                  Pre-race lobby
                </p>
                <h2 id="race-setup-title" className="font-display text-xl font-black uppercase tracking-wide text-white">
                  Race Setup
                </h2>
              </div>
              <button type="button" onClick={closeSetup} className="close-icon-button" aria-label="Close race setup">
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="title-modal-scroll menu-scroll">
              <section className="setup-section">
                <div className="setup-section-heading">
                  <span>01</span>
                  <div>
                    <h3>Choose a track</h3>
                    <p>All 8 championship environments</p>
                  </div>
                </div>
                <div className="track-grid">
                  {TRACK_ORDER.map((trackId, index) => {
                    const track = TRACK_CATALOG[trackId];
                    return (
                      <button
                        type="button"
                        key={trackId}
                        onClick={() => onSelectQuickTrack(trackId)}
                        className={`track-option ${
                          selectedQuickTrack === trackId ? 'is-active' : ''
                        }`}
                      >
                        <span className="font-telemetry">{String(index + 1).padStart(2, '0')}</span>
                        <strong>{TRACK_SHORT_NAMES[trackId]}</strong>
                        <small>{track.subtitle}</small>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="setup-section">
                <div className="setup-section-heading">
                  <span>02</span>
                  <div>
                    <h3>Race mode</h3>
                    <p>Choose the rules for this run</p>
                  </div>
                </div>
                <div className="setup-choice-grid">
                  {MODE_OPTIONS.map((mode) => (
                    <button
                      type="button"
                      key={mode}
                      onClick={() => onSelectQuickMode(mode)}
                      className={`setup-choice ${selectedQuickMode === mode ? 'is-active' : ''}`}
                    >
                      {MODE_LABELS[mode]}
                    </button>
                  ))}
                </div>
              </section>

              <section className="setup-section">
                <div className="setup-section-heading">
                  <span>03</span>
                  <div>
                    <h3>Time & weather</h3>
                    <p>Lighting changes the driving atmosphere</p>
                  </div>
                </div>
                <div className="setup-choice-grid weather-grid">
                  {WEATHER_OPTIONS.map((weather) => (
                    <button
                      type="button"
                      key={weather}
                      onClick={() => onSelectWeather(weather)}
                      className={`setup-choice ${selectedWeather === weather ? 'is-active' : ''}`}
                    >
                      {WEATHER_LABELS[weather]}
                    </button>
                  ))}
                </div>
              </section>

              <section className="setup-section setup-utility-grid">
                <button type="button" onClick={onStartDailyChallenge} className="setup-utility-card">
                  <Zap className="h-5 w-5 text-amber-300" />
                  <span>
                    <strong>Daily Challenge</strong>
                    <small>{daily.mutatorLabel} • +${daily.rewardCash.toLocaleString('en-US')}</small>
                  </span>
                </button>
                <button type="button" onClick={onRandomizedQuickRace} className="setup-utility-card">
                  <Gauge className="h-5 w-5 text-fuchsia-300" />
                  <span>
                    <strong>Random Matchup</strong>
                    <small>Surprise track & rival grid</small>
                  </span>
                </button>
              </section>

              <section className="setup-section">
                <div className="setup-section-heading">
                  <span>04</span>
                  <div>
                    <h3>Ghost challenge</h3>
                    <p>Load a shared MA-GHOST code</p>
                  </div>
                </div>
                <div className="ghost-loader">
                  <input
                    type="text"
                    value={ghostInput}
                    onChange={(event) => setGhostInput(event.target.value)}
                    placeholder="MA-GHOST-..."
                    aria-label="Ghost challenge code"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (ghostInput.trim()) {
                        onImportGhostCode(ghostInput.trim());
                        setGhostInput('');
                      }
                    }}
                  >
                    Load
                  </button>
                </div>
                {ghostImportMsg && <p className="mt-2 text-xs font-bold text-amber-300">{ghostImportMsg}</p>}
              </section>

              <section className="setup-section">
                <div className="setup-section-heading">
                  <span>05</span>
                  <div>
                    <h3>Driver handle</h3>
                    <p>Shown on race results and challenge links</p>
                  </div>
                </div>
                <input
                  type="text"
                  maxLength={22}
                  value={profile.playerName}
                  onChange={(event) => onPlayerNameChange(event.target.value)}
                  className="driver-name-input"
                  aria-label="Driver handle"
                />
              </section>
            </div>

            <footer className="title-modal-footer">
              <div>
                <span>Selected setup</span>
                <strong>{setupSummary}</strong>
              </div>
              <button
                type="button"
                onClick={() => {
                  closeSetup();
                  onQuickRace();
                }}
                className="modal-start-button"
              >
                <Flag className="h-5 w-5" />
                Start Race
              </button>
            </footer>
          </section>
        </div>
      )}
    </div>
  );
}
