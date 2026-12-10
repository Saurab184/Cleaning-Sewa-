import './Vmgo.css';

/* Shared settings for all icons */
const iconProps = {
  viewBox: '0 0 120 120',
  className: 'vmgo-svg',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

function VisionIcon() {
  return (
    <svg {...iconProps}>
      <path d="M6 61C22 38 40 29 60 29s38 9 54 32C98 83 80 93 60 93S22 83 6 61Z" />
      <path d="M52 43a20 20 0 1 1-11 14" />
      <circle cx="60" cy="61" r="8" />
      <path d="M60 5v14M18 22l11 12M102 22L91 34M18 112l11-12M102 112L91 100M60 103v14" />
    </svg>
  );
}

function MissionIcon() {
  return (
    <svg {...iconProps}>
      <path d="M81 17A50 50 0 1 0 107 45" />
      <path d="M74 33A33 33 0 1 0 91 52" />
      <path d="M63 48a16 16 0 1 0 13 14" />
      <path d="M59 64l31-31" />
      <path d="M85 38V22l13-13 2 13 13 2-13 14H85Z" />
    </svg>
  );
}

function GoalsIcon() {
  return (
    <svg {...iconProps}>
      {/* steps */}
      <path d="M4 115h112" />
      <path d="M10 115v-11h22v11M32 115V92h23v23M55 115V78h24v37M79 115V62h26v53" />
      {/* flag */}
      <path d="M92 62V6h23l-6 9 6 9H92" />
      {/* climber */}
      <circle cx="60" cy="31" r="7" />
      <path d="M62 43L52 62l-12 22M52 62l17 3v13M62 43l12 9 18-9M61 46l-15 12" />
    </svg>
  );
}

function ObjectivesIcon() {
  return (
    <svg {...iconProps}>
      {/* clipboard */}
      <path d="M68 112H16a6 6 0 0 1-6-6V22a6 6 0 0 1 6-6h20M66 16h20a6 6 0 0 1 6 6v43" />
      <path d="M36 23V11h9V5h12v6h9v12H36Z" />
      {/* checklist */}
      <path d="M23 44l4 4 7-8M45 45h33M23 66l4 4 7-8M45 67h26M23 88l4 4 7-8M45 89h18" />
      {/* target and dart */}
      <circle cx="89" cy="94" r="22" />
      <circle cx="89" cy="94" r="10" />
      <path d="M89 94l20-20M104 79V69l8-8 1 9 9 1-8 8h-10" />
    </svg>
  );
}

const NAV_ICONS = [
  { label: 'Vision', icon: <VisionIcon />, id: 'vision' },
  { label: 'Mission', icon: <MissionIcon />, id: 'mission' },
  { label: 'Goals', icon: <GoalsIcon />, id: 'goals' },
  { label: 'Objectives', icon: <ObjectivesIcon />, id: 'objectives' },
];

const GOALS_LIST = [
  "Enable transparent and efficient interactions between professionals and businesses through our platform's tools and features.",
  'Ensure trust through robust verification processes and accurate listings for all users.',
  'Provide equal access to opportunities for professionals from all backgrounds.',
  'Continuously enhance our platform with new technologies to deliver the best user experience.',
];

const OBJECTIVES_LIST = [
  'Expand our reach to new markets and demographics, ensuring that individuals and businesses from all backgrounds have access to our platform.',
  "Continuously improve the user experience on our platform, making it easier and more intuitive for users to find what they're looking for.",
  'Foster a strong community of professionals and businesses.',
  'Maintain high standards of security and privacy.',
];

export default function Vmgo() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      {/* HERO */}
      <section className="vmgo-hero">
        <h1>Vision, Mission, Goals and Objectives</h1>
      </section>

      {/* ICON NAV */}
      <section className="vmgo-icon-nav">
        {NAV_ICONS.map(({ label, icon, id }) => (
          <button
            type="button"
            key={id}
            className="vmgo-icon-btn"
            onClick={() => scrollTo(id)}
          >
            <span className="vmgo-icon">{icon}</span>
            <span className="vmgo-icon-label">{label}</span>
          </button>
        ))}
      </section>

      {/* VISION */}
      <section className="vmgo-block vmgo-block--grey" id="vision">
        <div className="vmgo-block-inner">
          <div className="vmgo-logo-col">
            <VisionIcon />
          </div>
          <div className="vmgo-card vmgo-card--light">
            <h2>Vision</h2>
            <p>
              Our vision at Cleaning Sewa is to create a future where every individual has access
              to opportunities that match their skills and aspirations.
            </p>
            <p>
              We envision a world where people searching for any service can easily connect with
              skilled professionals rather than hiring hefty commission from any service
              marketplace, and where an individual can have his/her digital profile showcasing
              their expertise.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="vmgo-block vmgo-block--white" id="mission">
        <div className="vmgo-block-inner vmgo-block-inner--reverse">
          <div className="vmgo-logo-col">
            <MissionIcon />
          </div>
          <div className="vmgo-card vmgo-card--dark">
            <h2>Mission</h2>
            <p>
              At Cleaning Sewa, our mission is to revolutionize the way work is connected with
              workers. We strive to provide a seamless platform that empowers individuals and
              businesses to find the perfect match for their needs, fostering opportunities for
              growth, collaboration, and success.
            </p>
          </div>
        </div>
      </section>

      {/* GOALS */}
      <section className="vmgo-block vmgo-block--grey" id="goals">
        <div className="vmgo-block-inner">
          <div className="vmgo-logo-col">
            <GoalsIcon />
          </div>
          <div className="vmgo-card vmgo-card--light">
            <h2>Our Goals</h2>
            <ul className="vmgo-list">
              {GOALS_LIST.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section className="vmgo-block vmgo-block--white" id="objectives">
      <div className="vmgo-block-inner vmgo-block-inner--reverse">
          <div className="vmgo-logo-col">
            <ObjectivesIcon />
          </div>
          <div className="vmgo-card vmgo-card--dark">
            <h2>Objectives</h2>
            <ul className="vmgo-list">
              {OBJECTIVES_LIST.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}