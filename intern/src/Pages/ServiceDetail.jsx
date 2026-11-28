import { useParams, Link } from 'react-router-dom';
import { SERVICE_DETAILS } from '../Data/services';
import './ServiceDetail.css';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICE_DETAILS[slug];

  // no detail data written yet for this service
  if (!service) {
    return (
      <section className="sd-intro">
        <h2>Details coming soon</h2>
        <Link to="/services">Back to Services</Link>
      </section>
    );
  }

  return (
    <>
      <section
        className="sd-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url(${service.img})`,
        }}
      >
        <p className="sd-breadcrumb">
          <Link to="/">Home</Link> &gt; <Link to="/services">Services</Link> &gt;{' '}
          <strong>{service.title}</strong>
        </p>
        <h1>{service.title} Services in Nepal</h1>
        <p>{service.heroText}</p>
        <Link to="/contact" className="sd-btn">
          Book {service.title} Service
        </Link>
      </section>

      {service.intro && (
        <section className="sd-intro">
          <h2>Professional {service.title} Services</h2>
          {service.intro.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </section>
      )}

      {service.scope && (
        <section className="sd-scope">
          <h2>Scope of Works</h2>
          <div className="sd-scope-grid">
            {service.scope.map((item) => (
              <div className="sd-scope-card" key={item.title}>
                <img src={item.img} alt={item.title} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {service.faqs && (
        <section className="sd-faq">
          <h2>Frequently Asked Questions</h2>
          {service.faqs.map((f) => (
            <details className="sd-faq-item" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
      )}
    </>
  );
}