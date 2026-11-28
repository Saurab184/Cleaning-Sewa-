// turns "Bathroom Cleaning" into "bathroom-cleaning"
export const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// Detail page data. The key MUST match the slug of the card title.
export const SERVICE_DETAILS = {
  /* ================= BATHROOM ================= */
  'bathroom-cleaning': {
    title: 'Bathroom Cleaning',
    img: '/images/Services/bathroom-cleaning.jpg',
    heroText:
      'Professional bathroom cleaning services to remove stains, mold, and bacteria, ensuring a fresh, hygienic, and spotless bathroom.',
    intro: [
      'Our bathroom cleaning services in Nepal ensure deep cleaning and sanitization of every corner. We remove stubborn stains, soap scum, hard water marks, and harmful bacteria from tiles, toilets, sinks, and shower areas.',
      'Using professional equipment and safe cleaning products, we restore cleanliness and hygiene, making your bathroom fresh, safe, and comfortable to use.',
    ],
    scope: [
      {
        title: 'Bathroom Deep Cleaning',
        text: 'Thorough cleaning of tiles, floors, and fixtures for complete hygiene.',
        img: '/images/Services/bathroom-deep-cleaning.jpg',
      },
      {
        title: 'Bathroom Sanitization',
        text: 'Eliminate germs, bacteria, and viruses for a safe environment.',
        img: '/images/Services/bathroom-sanitization.jpg',
      },
      {
        title: 'Tile & Grout Cleaning',
        text: 'Restore shine and remove dirt from tiles and grout lines.',
        img: '/images/Services/tile-grout-cleaning.jpg',
      },
    ],
    faqs: [
      {
        q: 'What does bathroom cleaning service include?',
        a: 'Our bathroom cleaning service includes deep cleaning of tiles, toilet, sink, shower area, mirrors, and removal of stains, mold, and bacteria for a hygienic space.',
      },
      {
        q: 'Do you remove hard water stains and mold?',
        a: 'Yes, we specialize in removing hard water stains, soap scum, and mold buildup using professional cleaning solutions.',
      },
      {
        q: 'Are the cleaning products safe?',
        a: 'Yes, we use safe and eco-friendly cleaning products that are effective while being safe for your family and surfaces.',
      },
      {
        q: 'How often should I get my bathroom cleaned?',
        a: 'For best hygiene, we recommend deep bathroom cleaning at least once a month depending on usage.',
      },
      {
        q: 'How can I book bathroom cleaning service?',
        a: "You can easily book by clicking the 'Book Bathroom Cleaning' button or requesting a free quote through our website.",
      },
    ],
  },

  /* ================= KITCHEN ================= */
  'kitchen-cleaning': {
    title: 'Kitchen Cleaning',
    img: '/images/Services/kitchen-cleaning.jpg',
    heroText:
      'Professional kitchen cleaning services for homes and apartments. Deep cleaning of countertops, cabinets, sinks, appliances, and floors to ensure a spotless and hygienic kitchen.',
    introTitle: 'Comprehensive Kitchen Cleaning Services',
    intro: [
      'Our kitchen cleaning services in Nepal ensure every corner of your kitchen is hygienic and sparkling clean. We use trained professionals, modern equipment, and safe cleaning products to remove grease, grime, and bacteria.',
      'We aim to create a healthy and safe cooking environment for you and your family with thorough and reliable kitchen cleaning.',
    ],
    scope: [
      {
        title: 'Countertops & Surfaces',
        text: 'Deep cleaning of countertops, tabletops, and other surfaces to remove dirt and grease.',
        img: '/images/Services/kitchen-countertops.jpg',
      },
      {
        title: 'Appliance Cleaning',
        text: 'Thorough cleaning of ovens, microwaves, refrigerators, and other kitchen appliances.',
        img: '/images/Services/kitchen-appliances.jpg',
      },
      {
        title: 'Floor & Cabinet Cleaning',
        text: 'Cleaning and disinfecting kitchen floors, cabinets, and storage areas for a spotless finish.',
        img: '/images/Services/kitchen-floor-cabinet.jpg',
      },
    ],
    faqs: [
      {
        q: 'What does the kitchen cleaning service include?',
        a: 'Our kitchen cleaning service includes deep cleaning of countertops, sinks, cabinets, appliances, tiles, and floors. We remove grease, grime, and ensure your kitchen is hygienic and spotless.',
      },
      {
        q: 'Do you use safe cleaning products?',
        a: 'Yes, we use safe and eco-friendly cleaning products that are effective on grease and grime while being safe for your family and kitchen surfaces.',
      },
      {
        q: 'Can I book a one-time or recurring service?',
        a: 'Yes, you can book a one-time deep cleaning or choose a weekly, bi-weekly, or monthly recurring service that fits your schedule.',
      },
      {
        q: 'Do you clean ovens and refrigerators?',
        a: 'Yes, we thoroughly clean the inside and outside of ovens, microwaves, refrigerators, and other kitchen appliances.',
      },
      {
        q: 'How can I schedule a kitchen cleaning service?',
        a: "You can easily schedule by clicking the 'Book Kitchen Cleaning' button or requesting a free quote through our website.",
      },
    ],
  },

  /* ================= HOME ================= */
  'home-cleaning': {
    title: 'Home Cleaning',
    img: '/images/Services/home-cleaning.jpg',
    heroText:
      'Professional home cleaning services for apartments and houses. Deep cleaning, carpet cleaning, AC cleaning, and sofa cleaning to ensure a spotless and hygienic home.',
    introTitle: 'Comprehensive Home Cleaning Services',
    intro: [
      'Our home cleaning services in Nepal ensure every corner of your house is spotless. We use trained professionals, modern equipment, and eco-friendly products for deep cleaning, carpet cleaning, sofa cleaning, AC cleaning, and post-construction cleanup.',
      'We take pride in delivering reliable and thorough cleaning, creating a healthy and hygienic living space for you and your family.',
    ],
    scope: [
      {
        title: 'Deep Home Cleaning',
        text: 'Complete residential cleaning including floors, bathrooms, kitchen, and living areas.',
        img: '/images/Services/home-deep-cleaning.jpg',
      },
      {
        title: 'Carpet & Sofa Cleaning',
        text: 'Remove dust, stains, and allergens from carpets and sofas for a fresh home.',
        img: '/images/Services/home-carpet-sofa.jpg',
      },
      {
        title: 'Bedroom Cleaning',
        text: 'Remove dust and debris after renovations or construction projects.',
        img: '/images/Services/home-bedroom.jpg',
      },
    ],
    faqs: [
      {
        q: 'What does the home cleaning service include?',
        a: 'Our home cleaning service includes deep cleaning of floors, bathrooms, kitchen, living areas, carpet cleaning, sofa cleaning, and AC cleaning. We ensure a hygienic and spotless home.',
      },
      {
        q: 'Do you provide eco-friendly cleaning products?',
        a: 'Yes, we use eco-friendly cleaning products that are effective on dirt and germs while being safe for your family, pets, and surfaces.',
      },
      {
        q: 'Can I book a one-time or recurring cleaning?',
        a: 'Yes, you can book a one-time deep cleaning or choose a weekly, bi-weekly, or monthly recurring service that fits your schedule.',
      },
      {
        q: 'Do you cover Sofa cleaning?',
        a: 'Yes, we clean all types of sofas, removing dust, stains, and allergens to leave them fresh and hygienic.',
      },
      {
        q: 'How can I schedule a home cleaning service?',
        a: "You can easily schedule by clicking the 'Book Home Cleaning' button or requesting a free quote through our website.",
      },
    ],
  },

  /* ================= CARPET ================= */
  'carpet-cleaning': {
    title: 'Carpet Cleaning',
    img: '/images/Services/carpet-cleaning.jpg',
    heroText:
      'Professional carpet cleaning services to remove stains, dust, and allergens, ensuring fresh, clean, and hygienic carpets.',
    intro: [
      'Our carpet cleaning services in Nepal are designed to deeply clean and restore your carpets. We remove embedded dirt, dust, allergens, and stains to improve cleanliness and indoor air quality.',
      'Using advanced equipment and safe cleaning solutions, we ensure your carpets look fresh, smell clean, and last longer.',
    ],
    scope: [
      {
        title: 'Deep Carpet Cleaning',
        text: 'Thorough cleaning to remove deep-seated dirt, dust, and allergens.',
        img: '/images/Services/carpet-deep-cleaning.jpg',
      },
      {
        title: 'Stain Removal',
        text: 'Remove tough stains and restore the original look of your carpets.',
        img: '/images/Services/carpet-stain-removal.jpg',
      },
      {
        title: 'Carpet Sanitization',
        text: 'Eliminate bacteria and allergens for a healthier environment.',
        img: '/images/Services/carpet-sanitization.jpg',
      },
    ],
    faqs: [
      {
        q: 'What does carpet cleaning service include?',
        a: 'Our carpet cleaning service includes deep vacuuming, stain removal, shampooing, and sanitization to remove dirt, allergens, and bacteria.',
      },
      {
        q: 'Can you remove tough stains from carpets?',
        a: 'Yes, we use professional stain removal solutions and equipment to remove tough stains such as food, drink, and pet marks.',
      },
      {
        q: 'Are the cleaning products safe?',
        a: 'Yes, we use safe and eco-friendly cleaning products that are effective while being safe for your family, pets, and carpet fibers.',
      },
      {
        q: 'How long does it take for carpets to dry?',
        a: 'Carpets usually dry within 4 to 8 hours depending on the carpet type, thickness, and room ventilation.',
      },
      {
        q: 'How can I book carpet cleaning service?',
        a: "You can easily book by clicking the 'Book Carpet Cleaning' button or requesting a free quote through our website.",
      },
    ],
  },

  // To add another service, copy a block above, paste it here,
  // and change the key (e.g. 'sofa-cleaning') and the text.
  // Add `introTitle: 'Comprehensive ... Services'` only if the heading
  // should differ from "Professional <title> Services".
};