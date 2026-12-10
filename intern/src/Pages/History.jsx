import './History.css';

const FOUNDERS = [
  {
    img: '/images/History/basudev.jpg',
    name: 'Basudev Koirala',
    role: 'Founder',
    quote:
      'Our journey has been guided by individuals whose expertise and leadership have driven key projects, strengthened operational performance, and maintained high service standards in a competitive environment.',
  },
  {
    img: '/images/History/bhumika.jpg',
    name: 'Bhumika Devi Dahal',
    role: 'Co-Founder',
    quote:
      'Through persistent effort, innovation, and a strong focus on customer satisfaction, we have played a meaningful role in improving hygiene standards and creating cleaner, healthier spaces for homes and businesses.',
  },
];

const MILESTONES = [
  {
    year: '2018 – Company Established',
    desc: 'Cleaning Sewa was officially founded in Kathmandu, marking the beginning of its journey in delivering professional cleaning services with a commitment to quality and reliability.',
  },
  {
    year: '2020 – Service Expansion',
    desc: 'Expanded service offerings to include residential, commercial, and specialized cleaning solutions, catering to a growing customer base across the city.',
  },
  {
    year: '2022 – Major Platform Launch',
    desc: 'Strengthened team capacity, improved service processes, and successfully handled large-scale cleaning projects for offices, apartments, and institutions.',
  },
  {
    year: '2024 – Modernization & Innovation',
    desc: 'Introduced advanced cleaning equipment, eco-friendly practices, and digital service management systems to enhance efficiency and customer experience.',
  },
];

export default function History() {
  return (
    <main>
      {/* HERO */}
      <section className="history-hero">
        <h1>History</h1>
      </section>

      {/* OUR BEGINNING */}
      <section className="history-section history-section--white">
        <div className="history-section-inner">
          <h2 className="history-heading">Our Beginning</h2>
          <p className="history-text">
            Cleaning Sewa began its journey with a mission to bring advanced digital transformation
            to industries that needed it the most. What started as a small initiative has now grown
            into a trusted technology partner for organizations across healthcare, employment, and
            tourism.
          </p>
          <div className="history-img-wrap">
            <img
              src="/images/History/beginning.jpg"
              alt="Our Beginning"
              className="history-main-img"
            />
          </div>
        </div>
      </section>

      {/* EVOLUTION */}
      <section className="history-section history-section--grey">
        <div className="history-section-inner">
          <h2 className="history-heading">Evolution Over the Years</h2>
          <p className="history-text">
            Our story began in the early 1980s when two best friends shared an unusual obsession—they
            loved cleaning. What started as a passion soon became a craft. From meticulously polishing
            antiques and restoring delicate items to detailing luxury cars and tidying posh homes,
            their dedication to perfection earned them a reputation for excellence between 1980 and
            1995.
          </p>
          <p className="history-text">
            As time passed, this legacy of care and precision was carried forward by the next
            generation. The son of one of the founders took the inspiration, vision, and expertise of
            his parents and transformed it into a professional cleaning enterprise. He introduced
            structured services, trained teams, and implemented methods to deliver consistent quality
            to a wider clientele.
          </p>
          <p className="history-text">
            Over the years, our company has evolved by adopting modern technologies, expanding our
            team, and building systems that support thousands of satisfied clients. Continuous
            learning, innovation, and adaptability have shaped our growth and helped us stay ahead of
            industry advancements.
          </p>

          {/* FOUNDERS */}
          <div className="history-founders-grid">
            {FOUNDERS.map((f) => (
              <div className="history-founder-card" key={f.name}>
                <img src={f.img} alt={f.name} className="history-founder-avatar" />
                <h3 className="history-founder-name">{f.name}</h3>
                <p className="history-founder-role">{f.role}</p>
                <p className="history-founder-quote">{f.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KEY MILESTONES */}
      <section className="history-section history-section--white">
        <div className="history-section-inner">
          <h2 className="history-heading">Key Milestones</h2>
          <div className="history-milestones">
            {MILESTONES.map((m) => (
              <div className="history-milestone-card" key={m.year}>
                <h3>{m.year}</h3>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR JOURNEY CONTINUES */}
      <section className="history-section history-section--grey history-journey-section">
        <div className="history-section-inner">
          <h2 className="history-heading">Our Journey Continues</h2>
          <p className="history-text">
            With each passing year, Cleaning Sewa grows stronger and more dedicated to delivering
            high-quality digital experiences. Our history reflects our commitment to innovation,
            service excellence, and building solutions that make a real difference.
          </p>
        </div>
      </section>
    </main>
  );
}
