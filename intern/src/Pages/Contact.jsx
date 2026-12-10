import './Contact.css';

const TEAM = [
  {
    img: '/images/Contact/ramesh.jpg',
    name: 'Ramesh Koirala',
    role: 'Director',
    roleColor: '#1a1a1a',
    whatsapp: 'https://wa.me/9779852024365',
  },
  {
    img: '/images/Contact/sanjana.jpg',
    name: 'Sanjana Lama',
    role: 'Operations Manager',
    roleColor: '#d97706',
    whatsapp: 'https://wa.me/9779852024365',
  },
  {
    img: '/images/Contact/sudeep.jpg',
    name: 'Sudeep Basnet',
    role: 'Customer Support Lead',
    roleColor: '#1a1a1a',
    whatsapp: 'https://wa.me/9779852024365',
  },
];

const CONTACT_DETAILS = [
  {
    label: 'Address',
    value: 'Pashupati Marg, Kamalpokhari,\nKathmandu, Nepal',
  },
  {
    label: 'Phone',
    value: '+977 98520 24365',
    href: 'tel:+9779852024365',
  },
  {
    label: 'Email',
    value: 'cleaningsewa@sriyog.com',
    href: 'mailto:cleaningsewa@sriyog.com',
  },
];

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <main>
      {/* HERO */}
      <section className="contact-hero">
        <h1>Contact Cleaning Sewa</h1>
        <p>Get in touch with Cleaning Sewa for inquiries, bookings, or support.</p>
      </section>

      {/* VISIT OUR OFFICE */}
      <section className="contact-office">
        <div className="contact-office-inner">
          <h2 className="contact-section-title">Visit Our Office</h2>
          <div className="contact-office-img-wrap">
            <img
              src="/images/Contact/office.jpg"
              alt="Cleaning Sewa Office"
              className="contact-office-img"
            />
          </div>
        </div>
      </section>

      {/* QUICK CONTACT */}
      <section className="contact-quick">
        <div className="contact-quick-inner">
          <h2 className="contact-section-title">Quick Contact</h2>
          <div className="contact-team-grid">
            {TEAM.map((member) => (
              <div className="contact-team-card" key={member.name}>
                <img
                  src={member.img}
                  alt={member.name}
                  className="contact-team-avatar"
                />
                <h3 className="contact-team-name">{member.name}</h3>
                <p
                  className="contact-team-role"
                  style={{ color: member.roleColor }}
                >
                  {member.role}
                </p>
                <a
                  href={member.whatsapp}
                  className="contact-whatsapp-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="contact-details-section">
        <div className="contact-details-inner">
          <h2 className="contact-section-title">Contact Details</h2>
          <div className="contact-details-grid">
            {CONTACT_DETAILS.map((item) => (
              <div className="contact-detail-col" key={item.label}>
                <h4>{item.label}</h4>
                {item.href ? (
                  <a href={item.href} className="contact-detail-value">
                    {item.value}
                  </a>
                ) : (
                  <p className="contact-detail-value">{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR LOCATION */}
      <section className="contact-map-section">
        <div className="contact-map-inner">
          <h2 className="contact-section-title">Our Location</h2>
          <div className="contact-map-wrap">
            <iframe
              title="Cleaning Sewa Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.0!2d85.3151!3d27.7103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb18fcb77fd4bd%3A0x58da37b02a81c5f!2sPashupati%20Marg%2C%20Kathmandu!5e0!3m2!1sen!2snp!4v1700000000000!5m2!1sen!2snp"
              width="100%"
              height="380"
              style={{ border: 0, display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
