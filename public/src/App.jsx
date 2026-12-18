import React, { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';

const pages = [
  { id: 'pg-home', label: 'Home' },
  { id: 'pg-about', label: 'About' },
  { id: 'pg-products', label: 'Products & Services' },
  { id: 'pg-weight', label: 'Weight Calculator' },
  { id: 'pg-gallery', label: 'Gallery' },
  { id: 'pg-contact', label: 'Contact' },
];

const navPages = pages
  .map((page, index) => ({ page, index }))
  .filter(({ page }) => page.id !== 'pg-contact');

const supplierBrands = [
  { className: 'supplier-apollo', first: 'APL', second: 'APOLLO' },
  { className: 'supplier-sail', first: 'SAIL' },
  { className: 'supplier-vizag', first: 'VIZAG', second: 'STEEL' },
  { className: 'supplier-tata', first: 'TATA', second: 'STEEL' },
  { className: 'supplier-jsw', first: 'JSW' },
  { className: 'supplier-jindal', first: 'JINDAL', second: 'STEEL & POWER' },
  { className: 'supplier-amns', first: 'AM/NS', second: 'INDIA' },
];

const products = [
  {
    name: 'TMT Bar',
    image: 'photo-1581092160562-40aa08e78837',
    description: 'Manufacturer of a wide range of products, including 12 mm iron TMT bars, 8 mm cast iron TMT bars, and more.',
  },
  {
    name: 'MS Billet',
    image: 'photo-1518709268805-4e9042af9f23',
    description: 'Offering a complete choice of products, including construction mild steel billets.',
  },
  {
    name: 'MS Angle',
    image: 'photo-1504328345606-18bbc8c9d7d1',
    description: 'Providing V-shaped, L-shaped, and Z-shaped mild steel angles.',
  },
  {
    name: 'MS Round Bar',
    image: 'photo-1530124566582-a618bc2615dc',
    description: 'Suppliers of mild steel round bars, available to customer specifications.',
  },
  {
    name: 'MS Square Bar',
    image: 'photo-1581092580497-e0d23cbdf1dc',
    description: 'Suppliers of mild steel square bars made to customer specifications.',
  },
  {
    name: 'MS Flat Bar',
    image: 'photo-1504307651254-35680f356dfd',
    description: 'Suppliers of mild steel flat bars made to customer specifications.',
  },
  {
    name: 'MS Channel',
    image: 'photo-1504328345606-18bbc8c9d7d1',
    description: 'Suppliers of mild steel channels, available to customer specifications.',
  },
  {
    name: 'GI & MS Pipe',
    image: 'photo-1504917595217-d4dc5ebe6122',
    description: 'A range of mild steel round pipes and construction-grade MS square pipes.',
  },
  {
    name: 'MS Coil Rolls',
    image: 'photo-1567789884554-0b844b597180',
    description: 'Mild steel coil rolls with thickness from 0.27-2.00 mm. Lengths available as required.',
  },
  {
    name: 'HR Sheets',
    image: 'photo-1504307651254-35680f356dfd',
    description: 'Mild steel hot-rolled sheets with thickness from 1.6-120 mm and 900 mm width.',
  },
  {
    name: 'GI Sheets',
    image: 'photo-1567789884554-0b844b597180',
    description: 'Suppliers of galvanized iron sheets to customer specifications.',
  },
  {
    name: 'GP Sheets',
    image: 'photo-1504307651254-35680f356dfd',
    description: 'Suppliers of galvanized plain sheets to customer specifications.',
  },
];

const galleryImages = [
  ['Steel stacked', 'photo-1504917595217-d4dc5ebe6122'],
  ['Construction', 'photo-1504307651254-35680f356dfd'],
  ['Welding', 'photo-1504328345606-18bbc8c9d7d1'],
  ['Pipes', 'photo-1530124566582-a618bc2615dc'],
  ['Metal sheets', 'photo-1567789884554-0b844b597180'],
  ['Industrial', 'photo-1581092160562-40aa08e78837'],
  ['Rods', 'photo-1504307651254-35680f356dfd'],
  ['Factory', 'photo-1581092580497-e0d23cbdf1dc'],
  ['Structural steel', 'photo-1518709268805-4e9042af9f23'],
];

const photo = (id, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const logoSrc = '/assets/ratan-iron-logo.png';
const companyAddress = 'SF NO. 617/3C, Athipalayam Road, Keeranatham, Coimbatore - 641035.';

const heroSlides = [
  {
    start: 'The Right ',
    highlight: 'Steel for Every',
    end: ' Strong Foundation.',
    detail: 'Your trusted destination for quality iron and steel products in Coimbatore. From structural steel to TMT bars, sheets and pipes, we help you find the right materials for every project.',
  },
  {
    start: 'Cornerstone of ',
    highlight: 'Infrastructure',
    end: '',
    detail: 'ISO 9001:2015 certified in supplying high-quality steel products for infrastructure demands.',
  },
  {
    start: 'Unrivalled Service for ',
    highlight: '35+ Years',
    end: '',
    detail: 'A trusted provider of fabrication and decoiling services across industries in Southern India.',
  },
  {
    start: 'Massive ',
    highlight: 'Warehousing',
    end: ' Facility',
    detail: 'A network of strategically located warehouses ensures uninterrupted supply.',
  },
];

const googleReviews = [
  {
    name: 'Rajeshkumar Balusamy',
    rating: 5,
    date: '5 months ago',
    text: 'Good service, Best price & Quality Material.',
  },
  {
    name: 'Ragu ji',
    rating: 5,
    date: '8 years ago',
    text: 'Best price good quality. Angle, channel, joist, flat, & steel tubes.',
  },
  {
    name: 'nagendran p',
    rating: 4,
    date: '3 years ago',
    text: 'They are had IBMC and IBMB and pipes.',
  },
  {
    name: 'DHANAM SATHISH',
    rating: 5,
    date: 'Edited 4 years ago',
    text: 'quality materials shop',
  },
  {
    name: 'Surya Ritika',
    rating: 5,
    date: '7 years ago',
    text: 'Good',
  },
  {
    name: 'Rajesh Kannan',
    rating: 5,
    date: '3 weeks ago',
  },
  {
    name: 'Thanga pandi',
    rating: 5,
    date: '7 years ago',
    photoCount: 1,
  },
];

const quoteProducts = [
  'MS Billet',
  'MS Square Bar',
  'MS Flat Bar',
  'MS Round Bar',
  'MS Angle',
  'MS Channel',
  'MS Coil Rolls',
  'TMT Bar',
  'HR Sheets',
  'GI & MS Pipe',
  'GI Sheet',
  'GP Sheets',
  'Steel Pipes',
  'Other',
];

let threeLoaderPromise;

function loadThree() {
  if (window.THREE) return Promise.resolve(window.THREE);

  if (!threeLoaderPromise) {
    threeLoaderPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
      script.async = true;
      script.onload = () => {
        if (window.THREE) resolve(window.THREE);
        else reject(new Error('Three.js loaded without exposing its global API.'));
      };
      script.onerror = () => reject(new Error('The Three.js script could not be loaded.'));
      document.head.appendChild(script);
    });
  }

  return threeLoaderPromise;
}

function RedButton({ children, onClick, type = 'button' }) {
  return (
    <button className="btn-red" onClick={onClick} type={type}>
      <span className="br-txt">
        {children}
        <span aria-hidden="true" className="br-arrow">→</span>
      </span>
    </button>
  );
}

function GhostButton({ children, onClick }) {
  return (
    <button className="btn-ghost" onClick={onClick} type="button">
      <span aria-hidden="true" className="bg-tl" />
      {children}
      <span aria-hidden="true" className="bg-br" />
    </button>
  );
}

function SupplierBrandGroup({ duplicate = false }) {
  return (
    <div aria-hidden={duplicate || undefined} className="suppliers-group" role="list">
      {supplierBrands.map(({ className, first, second }) => (
        <span className={`supplier-wordmark ${className}`} key={className} role="listitem">
          {first}
          {second && <strong>{second}</strong>}
        </span>
      ))}
    </div>
  );
}

function SuppliersSection() {
  return (
    <section aria-labelledby="suppliers-heading" className="suppliers-section">
      <div className="suppliers-heading-row">
        <h2 id="suppliers-heading">Our Suppliers</h2>
      </div>
      <div aria-label="Supplier brands" className="suppliers-marquee" role="region">
        <div className="suppliers-track">
          <SupplierBrandGroup />
          <SupplierBrandGroup duplicate />
        </div>
      </div>
    </section>
  );
}

function GoogleReviewsSection({ isActive }) {
  const [activeReview, setActiveReview] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);

  useEffect(() => {
    if (!isActive || isHovered || hasFocus || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveReview((current) => (current + 1) % googleReviews.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [hasFocus, isActive, isHovered]);

  const showReview = (offset) => {
    setActiveReview((current) => (current + offset + googleReviews.length) % googleReviews.length);
  };
  const review = googleReviews[activeReview];

  return (
    <section
      aria-labelledby="google-reviews-heading"
      className="google-reviews-section"
      id="google-reviews"
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
      }}
      onFocusCapture={() => setHasFocus(true)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="google-reviews-heading">
        <span className="google-reviews-eyebrow">Customer feedback</span>
        <h2 id="google-reviews-heading">Google Reviews</h2>
        <p>Trusted by customers for quality products and dependable service.</p>
      </div>

      <div aria-live="off" className="google-review-card" key={review.name}>
        <div className="google-review-top">
          <div aria-hidden="true" className="google-review-avatar">{review.name.charAt(0).toUpperCase()}</div>
          <div className="google-review-author">
            <h3>{review.name}</h3>
            <span>{review.date}</span>
          </div>
          <span aria-label="Google" className="google-review-mark">G</span>
        </div>
        <div aria-label={`${review.rating} out of 5 stars`} className="google-review-stars">
          {Array.from({ length: 5 }, (_, index) => (
            <span aria-hidden="true" className={index < review.rating ? 'is-filled' : ''} key={index}>★</span>
          ))}
        </div>
        <p className="google-review-text">
          {review.text || (review.photoCount ? `Shared ${review.photoCount} photo` : 'Left a 5-star rating.')}
        </p>
      </div>

      <div aria-label="Google review carousel controls" className="google-review-controls" role="group">
        <button aria-label="Previous review" onClick={() => showReview(-1)} type="button">‹</button>
        <div className="google-review-dots">
          {googleReviews.map((item, index) => (
            <button
              aria-current={activeReview === index ? 'true' : undefined}
              aria-label={`Show review by ${item.name}`}
              className={activeReview === index ? 'is-active' : ''}
              key={item.name}
              onClick={() => setActiveReview(index)}
              type="button"
            />
          ))}
        </div>
        <button aria-label="Next review" onClick={() => showReview(1)} type="button">›</button>
      </div>
    </section>
  );
}

function LocationPin() {
  return (
    <svg aria-hidden="true" className="location-pin" focusable="false" viewBox="0 0 24 24">
      <path
        d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <circle cx="12" cy="10" fill="currentColor" r="2.5" />
    </svg>
  );
}

function Footer({ onNavigate, compact = false, copyrightOnly = false }) {
  const footerDetails = (
    <div className="ft-bot">
      <p>© Ratan Iron Company 2024. All rights reserved.</p>
    </div>
  );

  if (copyrightOnly) {
    return (
      <footer className="footer-copyright-only">
        {footerDetails}
      </footer>
    );
  }

  if (compact) {
    return (
      <footer>
        <div className="ft-mini-brand">
          <img alt="Ratan Iron Company logo" src={logoSrc} />
          <span>RATAN <em>IRON</em></span>
        </div>
        {footerDetails}
      </footer>
    );
  }

  return (
    <footer>
      <div className="ft-grid">
        <div className="ft-intro">
          <div className="ft-brand">
            <img alt="Ratan Iron Company logo" src={logoSrc} />
            <span>RATAN <em>IRON</em> CO.</span>
          </div>
          <p className="ft-desc">
            Leading steel manufacturers &amp; suppliers in South India. Wholesale &amp; retail
            iron &amp; steel products since 2016, Coimbatore.
          </p>
          <div className="ft-soc">
            <a className="soc" href="#facebook" title="Facebook">f</a>
            <a className="soc" href="#youtube" title="YouTube">▶</a>
            <a className="soc" href="#instagram" title="Instagram">◎</a>
            <a className="soc" href="https://wa.me/917397744141" title="WhatsApp">✉</a>
          </div>
        </div>
        <div className="ft-col">
          <h5>Quick Links</h5>
          <ul>
            {pages.map((page, index) => (
              <li key={page.id}>
                <a href={`#${page.id}`} onClick={(event) => {
                  event.preventDefault();
                  onNavigate(index);
                }}>
                  {index === 1 ? 'About Us' : page.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="ft-col">
          <h5>Products</h5>
          <ul>
            {quoteProducts.slice(0, 6).map((product) => (
              <li key={product}><a href="#pg-products" onClick={(event) => {
                event.preventDefault();
                onNavigate(2);
              }}>{product}</a></li>
            ))}
          </ul>
        </div>
        <div className="ft-col">
          <h5>More</h5>
          <ul>
            {quoteProducts.slice(6, 12).map((product) => (
              <li key={product}><a href="#pg-products" onClick={(event) => {
                event.preventDefault();
                onNavigate(2);
              }}>{product}</a></li>
            ))}
          </ul>
        </div>
        <div className="ft-col ft-contact">
          <h5>Contact Us</h5>
          <ul>
            <li className="ft-address-item">
              <LocationPin />
              <address>{companyAddress}</address>
            </li>
            <li><a href="tel:+917397744704">+91 73977 44704</a></li>
            <li><a href="mailto:ratanironcompany@gmail.com">ratanironcompany@gmail.com</a></li>
            <li>
              <a href="https://wa.me/917397744141" rel="noopener noreferrer" target="_blank">
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      {footerDetails}
    </footer>
  );
}

function ContactContent({ formSent, idPrefix, onSubmit }) {
  const nameId = `${idPrefix}-name`;
  const phoneId = `${idPrefix}-phone`;
  const emailId = `${idPrefix}-email`;
  const productId = `${idPrefix}-product`;
  const messageId = `${idPrefix}-message`;

  return (
    <div className="con-wrap">
      <div className="con-info">
        <div className="sec-tag">Reach Us</div>
        <h2 className="sec-title">Get In Touch</h2>
        <p className="sec-sub" style={{ margin: '.6rem 0 1.8rem' }}>
          Looking for quality steel at the best prices? Our team is ready to assist with
          quotes, bulk orders and custom specs.
        </p>
        <div className="info-row">
          <div aria-hidden="true" className="i-ico"><LocationPin /></div>
          <div className="i-txt"><h4>Location</h4><p>{companyAddress}</p></div>
        </div>
        <div className="info-row">
          <div aria-hidden="true" className="i-ico">
            <svg viewBox="0 0 24 24"><path d="M7 3.8 4.8 5.2c-.7.5-.9 1.4-.6 2.2 2.2 5.4 6.5 9.7 11.9 11.9.8.3 1.7.1 2.2-.6l1.4-2.2-4.1-2.8-1.6 1.7a14.6 14.6 0 0 1-5.8-5.8l1.7-1.6L7 3.8Z" /></svg>
          </div>
          <div className="i-txt"><h4>Phone</h4><p><a href="tel:+917397744704">+91 73977 44704</a></p></div>
        </div>
        <div className="info-row">
          <div aria-hidden="true" className="i-ico">
            <svg viewBox="0 0 24 24"><rect height="14" rx="2" width="18" x="3" y="5" /><path d="m4 7 8 6 8-6" /></svg>
          </div>
          <div className="i-txt"><h4>Email</h4><p><a href="mailto:ratanironcompany@gmail.com">ratanironcompany@gmail.com</a></p></div>
        </div>
        <div className="info-row">
          <div aria-hidden="true" className="i-ico">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.5 2" /></svg>
          </div>
          <div className="i-txt"><h4>Business Hours</h4><p>Mon – Sat: 9:00 AM – 6:00 PM · Sunday: Closed</p></div>
        </div>
        <div className="map-frame">
          <a
            className="map-link"
            href="https://www.google.com/maps/search/?api=1&query=Ratan+Iron+Company+Coimbatore"
            rel="noopener noreferrer"
            target="_blank"
          >
            Open in Maps <span aria-hidden="true">↗</span>
          </a>
          <iframe
            allowFullScreen
            height="260"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.0!2d76.9800431!3d11.10207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f75d9bd65833%3A0x80ec57a4f2e5d676!2sRatan%20Iron%20Company!5e0!3m2!1sen!2sin!4v1700000000001"
            style={{ border: 0, display: 'block' }}
            title="Ratan Iron Company location"
            width="100%"
          />
        </div>
      </div>
      <div className="con-form-box">
        <div className="quote-inner">
          <h3>Request a <span>Free Quote</span></h3>
          <div className="q-sub-tag">Fast response · No obligation</div>
          <form onSubmit={onSubmit}>
            <div className="form-cols">
              <div className="f-grp">
                <label htmlFor={nameId}>Full Name *</label>
                <input autoComplete="name" id={nameId} name="name" placeholder="Your name" required />
              </div>
              <div className="f-grp">
                <label htmlFor={phoneId}>Phone *</label>
                <input autoComplete="tel" id={phoneId} name="phone" placeholder="+91 XXXXX XXXXX" required type="tel" />
              </div>
            </div>
            <div className="f-grp">
              <label htmlFor={emailId}>Email</label>
              <input autoComplete="email" id={emailId} name="email" placeholder="you@example.com" type="email" />
            </div>
            <div className="q-divider">Product &amp; Message</div>
            <div className="f-grp">
              <label htmlFor={productId}>Product Required</label>
              <select defaultValue="" id={productId} name="product">
                <option value="">— Select product —</option>
                {quoteProducts.map((product) => <option key={product}>{product}</option>)}
              </select>
            </div>
            <div className="f-grp">
              <label htmlFor={messageId}>Message / Specifications</label>
              <textarea id={messageId} name="message" placeholder="Quantity, grade, dimensions, delivery location…" />
            </div>
            <button className="f-submit" type="submit">
              <span aria-hidden="true" className="fs-shine" />Send Request →
            </button>
            {formSent && (
              <div className="f-ok" role="status" style={{ display: 'block' }}>
                ✓ Thank you! We&apos;ll contact you shortly.
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

const lengthUnitFactors = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  in: 0.0254,
  ft: 0.3048,
};

function WeightCalculator() {
  const [diameter, setDiameter] = useState('8');
  const [diameterUnit, setDiameterUnit] = useState('mm');
  const [length, setLength] = useState('1000');
  const [lengthUnit, setLengthUnit] = useState('mm');
  const diameterMeters = Number(diameter) * lengthUnitFactors[diameterUnit];
  const lengthMeters = Number(length) * lengthUnitFactors[lengthUnit];
  const validDiameter = Number.isFinite(diameterMeters) && diameterMeters > 0;
  const validLength = Number.isFinite(lengthMeters) && lengthMeters > 0;
  const weightPerMeter = validDiameter
    ? Math.PI * (diameterMeters ** 2 / 4) * 7850
    : null;
  const totalWeight = weightPerMeter !== null && validLength
    ? weightPerMeter * lengthMeters
    : null;
  const formatWeight = (weight) => new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(weight);
  const diameterUnits = ['mm', 'cm', 'm', 'in'];
  const lengthUnits = ['mm', 'cm', 'm', 'in', 'ft'];

  return (
    <div className="weight-wrap">
      <header className="weight-heading">
        <div className="sec-tag">Steel Material Calculator</div>
        <h1 className="weight-title">Round Bar Weight Calculator</h1>
        <p>
          Estimate the theoretical weight of a round steel bar using its diameter and length.
          Choose a unit for each measurement to see the result instantly.
        </p>
      </header>

      <div className="weight-card">
        <div aria-label="Round bar dimensions and calculated weights" className="weight-table">
          <div className="weight-row">
            <label className="weight-label" htmlFor="round-bar-diameter">Diameter (D)</label>
            <div className="weight-controls">
              <input
                id="round-bar-diameter"
                min="0"
                onChange={(event) => setDiameter(event.target.value)}
                placeholder="Enter diameter"
                step="any"
                type="number"
                value={diameter}
              />
              <select
                aria-label="Diameter unit"
                onChange={(event) => setDiameterUnit(event.target.value)}
                value={diameterUnit}
              >
                {diameterUnits.map((unit) => <option key={unit} value={unit}>{unit}</option>)}
              </select>
            </div>
          </div>
          <div className="weight-row">
            <label className="weight-label" htmlFor="round-bar-length">Length (L)</label>
            <div className="weight-controls">
              <input
                id="round-bar-length"
                min="0"
                onChange={(event) => setLength(event.target.value)}
                placeholder="Enter length"
                step="any"
                type="number"
                value={length}
              />
              <select
                aria-label="Length unit"
                onChange={(event) => setLengthUnit(event.target.value)}
                value={lengthUnit}
              >
                {lengthUnits.map((unit) => <option key={unit} value={unit}>{unit}</option>)}
              </select>
            </div>
          </div>
          <div className="weight-row weight-result-row">
            <div className="weight-label">Weight per meter</div>
            <output aria-live="polite" className="weight-result">
              {!validDiameter ? 'Enter a positive diameter' : `${formatWeight(weightPerMeter)} kg/m`}
            </output>
          </div>
          <div className="weight-row weight-result-row">
            <div className="weight-label">Total Weight</div>
            <output aria-live="polite" className="weight-result">
              {!validDiameter
                ? 'Enter a positive diameter'
                : !validLength
                  ? 'Enter a positive length'
                  : `${formatWeight(totalWeight)} kg`}
            </output>
          </div>
        </div>

        <div className="weight-diagram">
          <svg aria-label="Round steel bar diagram showing diameter D and length L" role="img" viewBox="0 0 300 170">
            <defs>
              <linearGradient id="bar-shade" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#f8fafc" />
                <stop offset=".5" stopColor="#9ca3af" />
                <stop offset="1" stopColor="#e5e7eb" />
              </linearGradient>
            </defs>
            <path d="M82 55 203 18a27 27 0 0 1 17 51L99 119z" fill="url(#bar-shade)" stroke="#d7dee8" strokeWidth="2" />
            <ellipse cx="82" cy="87" fill="#cbd5e1" rx="40" ry="33" stroke="#173b7a" strokeWidth="3" />
            <path d="M82 55 203 18m17 51L99 119M42 87v50m80-50v50m-80 0h80m80-68 20 24m-20-24 8 30m12-6-10 6" fill="none" stroke="#8ebbe8" strokeWidth="2" />
            <text fill="#f3f5ff" fontSize="16" textAnchor="middle" x="82" y="158">D</text>
            <text fill="#f3f5ff" fontSize="16" textAnchor="middle" x="174" y="107">L</text>
          </svg>
        </div>

        <p className="weight-note">
          Approximate theoretical weight, based on steel density of 7,850 kg/m³. Actual weight
          may vary by grade and manufacturing tolerances.
        </p>
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="sec-head">
      <div className="sec-tag">{eyebrow}</div>
      <h2 className="sec-title">{title}</h2>
      {children && <p className="sec-sub">{children}</p>}
    </div>
  );
}

function WhyCard({ number, icon, title, children }) {
  return (
    <article className="w-card">
      <div aria-hidden="true" className="w-bg-num">{number}</div>
      <div aria-hidden="true" className="w-icon">{icon}</div>
      <h4>{title}</h4>
      <p>{children}</p>
    </article>
  );
}

function ProductCard({ image, name, onView }) {
  return (
    <article className="p-card">
      <button
        aria-label={`View ${name}`}
        className="p-card-image"
        onClick={onView}
        type="button"
      >
        <img alt={name} loading="lazy" src={photo(image, 900)} />
      </button>
      <div className="p-card-content">
        <h3 className="p-name">{name}</h3>
        <button
          aria-label={`View details for ${name}`}
          className="p-view"
          onClick={onView}
          type="button"
        >
          View Details
        </button>
      </div>
    </article>
  );
}

function App() {
  const [activePage, setActivePage] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');
  const [lightboxDetails, setLightboxDetails] = useState(null);
  const [formSent, setFormSent] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [isAtPageTop, setIsAtPageTop] = useState(true);
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem('theme-preference') === 'dark' ? 'dark' : 'light';
    } catch (error) {
      console.error('Unable to read the saved theme preference.', error);
      return 'light';
    }
  });
  const activePageRef = useRef(activePage);
  const lastScrollYRef = useRef(0);
  const navHiddenRef = useRef(false);
  const navigationBusyRef = useRef(false);
  const wheelCoolingRef = useRef(false);
  const touchStartRef = useRef({ x: 0, y: 0 });
  const stripRef = useRef(null);
  const heroVideoRef = useRef(null);
  const canvasRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return undefined;

    if (activePage !== 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause();
      return undefined;
    }

    const playback = video.play();
    if (playback) {
      playback.catch((error) => {
        console.error('The steelworks hero video could not start.', error);
      });
    }

    return undefined;
  }, [activePage]);

  useEffect(() => {
    if (activePage !== 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [activePage]);

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    try {
      window.localStorage.setItem('theme', theme);
      window.localStorage.setItem('theme-preference', theme);
    } catch (error) {
      console.error('Unable to save the theme preference.', error);
    }
  }, [theme]);

  const goTo = useCallback((index, hideNav = false) => {
    if (index === activePageRef.current || navigationBusyRef.current) return;
    navigationBusyRef.current = true;
    activePageRef.current = index;
    setActivePage(index);
    setMenuOpen(false);
    lastScrollYRef.current = 0;
    navHiddenRef.current = hideNav;
    setIsAtPageTop(true);
    document.getElementById('nav')?.classList.toggle('nav-hidden', hideNav);
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.setTimeout(() => {
      navigationBusyRef.current = false;
    }, 750);
  }, []);

  const togglePageScroll = useCallback(() => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'instant'
      : 'smooth';

    if (!isAtPageTop) {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const currentPage = document.getElementById(pages[activePageRef.current].id);
    if (!currentPage) return;

    const pageBottom = currentPage.getBoundingClientRect().bottom + window.scrollY;
    window.scrollTo({
      top: Math.max(0, pageBottom - window.innerHeight),
      behavior,
    });
  }, [isAtPageTop]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => current === 'light' ? 'dark' : 'light');
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxImage('');
        setLightboxDetails(null);
        setMenuOpen(false);
      }
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        goTo(Math.min(activePageRef.current + 1, pages.length - 1));
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        goTo(Math.max(activePageRef.current - 1, 0));
      }
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollYRef.current;
      const scrollingUp = currentScrollY < lastScrollYRef.current;
      setIsAtPageTop(currentScrollY <= 32);
      const nav = document.getElementById('nav');
      nav?.classList.toggle('glow', currentScrollY > 10 || activePageRef.current > 0);
      if (currentScrollY > 80 && scrollingDown) navHiddenRef.current = true;
      else if (scrollingUp) navHiddenRef.current = false;
      nav?.classList.toggle('nav-hidden', navHiddenRef.current);
      lastScrollYRef.current = currentScrollY;
    };

    const handleWheel = (event) => {
      if (event.deltaY < -60) {
        navHiddenRef.current = false;
        document.getElementById('nav')?.classList.remove('nav-hidden');
      }
      if (wheelCoolingRef.current || navigationBusyRef.current) return;
      const current = document.getElementById(pages[activePageRef.current].id);
      if (!current) return;
      const atTop = window.scrollY <= 0;
      const atBottom = window.scrollY + window.innerHeight >= current.scrollHeight - 5;

      if (event.deltaY > 60 && atBottom) {
        const nextPage = Math.min(activePageRef.current + 1, pages.length - 1);
        if (nextPage === activePageRef.current) {
          navHiddenRef.current = true;
          document.getElementById('nav')?.classList.add('nav-hidden');
        } else {
          goTo(nextPage, true);
        }
      } else if (event.deltaY < -60 && atTop) {
        goTo(Math.max(activePageRef.current - 1, 0));
      } else {
        return;
      }
      wheelCoolingRef.current = true;
      window.setTimeout(() => {
        wheelCoolingRef.current = false;
      }, 1000);
    };

    const handleTouchStart = (event) => {
      touchStartRef.current = {
        x: event.touches[0].clientX,
        y: event.touches[0].clientY,
      };
    };

    const handleTouchEnd = (event) => {
      if (navigationBusyRef.current) return;
      const dx = event.changedTouches[0].clientX - touchStartRef.current.x;
      const dy = event.changedTouches[0].clientY - touchStartRef.current.y;
      if (Math.abs(dx) <= Math.abs(dy) * 1.5 || Math.abs(dx) <= 60) return;
      goTo(dx < 0
        ? Math.min(activePageRef.current + 1, pages.length - 1)
        : Math.max(activePageRef.current - 1, 0));
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('wheel', handleWheel, { passive: true });

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [goTo]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = heroRef.current;
    if (!canvas || !container) return undefined;

    let cancelled = false;
    let frameId = 0;
    let renderer;
    let resizeObserver;

    const startScene = () => {
      if (cancelled || !window.THREE) return;
      const THREE = window.THREE;
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
      camera.position.set(0, 0, 8);
      scene.add(new THREE.AmbientLight(0xffffff, 0.45));

      const keyLight = new THREE.DirectionalLight(0xfff8ee, 1.6);
      keyLight.position.set(-4, 8, 5);
      scene.add(keyLight);

      const accentLight = new THREE.PointLight(0x173b7a, 8, 14);
      accentLight.position.set(3, 1, 3);
      scene.add(accentLight);

      const blueLight = new THREE.PointLight(0x3a6db5, 3, 16);
      blueLight.position.set(-4, -2, -3);
      scene.add(blueLight);

      const steelMaterial = new THREE.MeshPhongMaterial({
        color: 0x8a949e,
        specular: 0xffffff,
        shininess: 240,
      });
      const accentMaterial = new THREE.MeshPhongMaterial({
        color: 0x173b7a,
        specular: 0x9bb8ee,
        shininess: 300,
        emissive: 0x07152f,
        emissiveIntensity: 0.2,
      });

      const core = new THREE.Group();
      scene.add(core);
      const shell = new THREE.Mesh(new THREE.SphereGeometry(0.75, 48, 48), accentMaterial);
      core.add(shell);

      const inner = new THREE.Mesh(
        new THREE.SphereGeometry(0.4, 32, 32),
        new THREE.MeshPhongMaterial({
          color: 0x9bb8ee,
          emissive: 0x173b7a,
          emissiveIntensity: 0.8,
          transparent: true,
          opacity: 0.65,
        }),
      );
      core.add(inner);

      const rings = [1.1, 1.6, 1.95].map((radius, index) => {
        const material = new THREE.MeshPhongMaterial({
          color: index === 1 ? 0xcccccc : 0x173b7a,
          transparent: index !== 0,
          opacity: index === 0 ? 1 : index === 1 ? 0.28 : 0.17,
          emissive: index === 0 ? 0x091b3a : 0x000000,
        });
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(radius, index === 0 ? 0.025 : 0.017, 12, 90),
          material,
        );
        ring.rotation.x = index === 1 ? Math.PI / 3 : index === 2 ? -Math.PI / 5 : 0;
        ring.rotation.z = index === 2 ? Math.PI / 7 : 0;
        core.add(ring);
        return ring;
      });

      const bars = new THREE.Group();
      scene.add(bars);
      const orbitBars = [];
      for (let index = 0; index < 8; index += 1) {
        const angle = (index / 8) * Math.PI * 2;
        const mesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.07, 0.07, 3.5, 18),
          index < 2 ? accentMaterial.clone() : steelMaterial.clone(),
        );
        mesh.userData = { radius: 2.15, speed: 0.18 + index * 0.004, angle, bob: index };
        bars.add(mesh);
        orbitBars.push(mesh);
      }

      for (let index = 0; index < 5; index += 1) {
        const angle = (index / 5) * Math.PI * 2 + 0.3;
        const mesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 3.1, 0.12),
          steelMaterial.clone(),
        );
        mesh.userData = { radius: 1.15, speed: -0.25 + index * 0.007, angle, bob: index + 10 };
        bars.add(mesh);
        orbitBars.push(mesh);
      }

      const fragments = new THREE.Group();
      scene.add(fragments);
      const fragmentGeometry = new THREE.BoxGeometry(0.65, 0.065, 0.065);
      for (let index = 0; index < 16; index += 1) {
        const mesh = new THREE.Mesh(fragmentGeometry, steelMaterial.clone());
        const radius = 2.5 + Math.random() * 1.8;
        const theta = Math.random() * Math.PI * 2;
        const phi = (Math.random() - 0.5) * Math.PI;
        mesh.position.set(
          radius * Math.cos(phi) * Math.cos(theta),
          radius * Math.sin(phi) * 0.7,
          radius * Math.cos(phi) * Math.sin(theta),
        );
        mesh.rotation.set(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI,
        );
        mesh.userData = {
          rotX: (Math.random() - 0.5) * 0.012,
          rotY: (Math.random() - 0.5) * 0.016,
          rotZ: (Math.random() - 0.5) * 0.009,
          pulse: Math.random() * Math.PI * 2,
        };
        fragments.add(mesh);
      }

      const particleCount = 320;
      const particlePositions = new Float32Array(particleCount * 3);
      const particleData = Array.from({ length: particleCount }, () => {
        const theta = Math.random() * Math.PI * 2;
        const phi = (Math.random() - 0.5) * Math.PI;
        return {
          theta,
          phi,
          radius: 0.8 + Math.random() * 0.5,
          speed: 0.3 + Math.random() * 0.9,
          age: Math.random() * 7,
          maxAge: 3 + Math.random() * 5,
          verticalSpeed: (Math.random() - 0.3) * 0.016,
        };
      });
      particleData.forEach(({ theta, phi, radius }, index) => {
        particlePositions[index * 3] = radius * Math.cos(phi) * Math.cos(theta);
        particlePositions[index * 3 + 1] = radius * Math.sin(phi);
        particlePositions[index * 3 + 2] = radius * Math.cos(phi) * Math.sin(theta);
      });
      const particleGeometry = new THREE.BufferGeometry();
      particleGeometry.setAttribute(
        'position',
        new THREE.BufferAttribute(particlePositions, 3),
      );
      const particles = new THREE.Points(
        particleGeometry,
        new THREE.PointsMaterial({
          color: 0x173b7a,
          size: 0.06,
          transparent: true,
          opacity: 0.88,
          sizeAttenuation: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      scene.add(particles);

      let targetMouseX = 0;
      let targetMouseY = 0;
      let cameraMouseX = 0;
      let cameraMouseY = 0;
      const handleMouseMove = (event) => {
        targetMouseX = (event.clientX / window.innerWidth - 0.5) * 2;
        targetMouseY = -(event.clientY / window.innerHeight - 0.5) * 2;
      };
      document.addEventListener('mousemove', handleMouseMove);

      const resize = () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };

      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(container);
      window.addEventListener('resize', resize);

      let time = 0;
      const animate = () => {
        frameId = window.requestAnimationFrame(animate);
        time += 0.007;
        cameraMouseX += (targetMouseX - cameraMouseX) * 0.04;
        cameraMouseY += (targetMouseY - cameraMouseY) * 0.04;
        camera.position.x += (cameraMouseX - camera.position.x) * 0.04;
        camera.position.y += (cameraMouseY * 0.6 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);

        orbitBars.forEach((bar) => {
          const angle = time * bar.userData.speed + bar.userData.angle;
          bar.position.set(
            Math.cos(angle) * bar.userData.radius,
            Math.sin(time * 0.65 + bar.userData.bob) * 0.24,
            Math.sin(angle) * bar.userData.radius,
          );
          bar.rotation.y = angle + Math.PI / 2;
        });

        const pulse = 1 + Math.sin(time * 1.9) * 0.05;
        shell.scale.setScalar(pulse);
        inner.scale.setScalar(1 + Math.sin(time * 2.5 + 1) * 0.08);
        core.rotation.set(time * 0.09, time * 0.22, 0);
        rings[0].rotation.z = time * 0.58;
        rings[1].rotation.y = time * 0.4;
        rings[1].rotation.z = time * 0.19;
        rings[2].rotation.x += 0.004;
        rings[2].rotation.z += 0.007;
        bars.rotation.y = time * 0.04;
        fragments.children.forEach((fragment) => {
          fragment.rotation.x += fragment.userData.rotX;
          fragment.rotation.y += fragment.userData.rotY;
          fragment.rotation.z += fragment.userData.rotZ;
          fragment.scale.setScalar(
            1 + Math.sin(time * 0.95 + fragment.userData.pulse) * 0.045,
          );
        });
        fragments.rotation.y = time * 0.04;

        particleData.forEach((particle, index) => {
          particle.age += 0.016;
          if (particle.age > particle.maxAge) {
            particle.age = 0;
            particle.radius = 0.8 + Math.random() * 0.4;
            particle.theta = Math.random() * Math.PI * 2;
            particle.phi = (Math.random() - 0.5) * Math.PI;
            particle.verticalSpeed = (Math.random() - 0.3) * 0.016;
          }
          const life = particle.age / particle.maxAge;
          particle.radius += particle.speed * 0.012 * (1 - life * 0.5);
          particlePositions[index * 3] =
            particle.radius * Math.cos(particle.phi) * Math.cos(particle.theta);
          particlePositions[index * 3 + 1] =
            particle.radius * Math.sin(particle.phi) + particle.verticalSpeed * particle.age * 12;
          particlePositions[index * 3 + 2] =
            particle.radius * Math.cos(particle.phi) * Math.sin(particle.theta);
        });
        particleGeometry.attributes.position.needsUpdate = true;

        accentLight.position.set(
          Math.cos(time * 0.52) * 4.2,
          Math.sin(time * 0.75) * 1.6,
          Math.sin(time * 0.52) * 4.2,
        );
        accentLight.intensity = 8 + Math.sin(time * 2) * 3;
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', resize);
        resizeObserver?.disconnect();
        window.cancelAnimationFrame(frameId);
        scene.traverse((object) => {
          object.geometry?.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose());
          } else {
            object.material?.dispose();
          }
        });
        renderer.dispose();
      };
    };

    let stopScene;
    if (window.THREE) {
      stopScene = startScene();
    } else {
      loadThree()
        .then(() => {
          if (!cancelled) stopScene = startScene();
        })
        .catch((error) => {
          console.error('The animated steel hero could not load Three.js.', error);
        });
    }

    return () => {
      cancelled = true;
      stopScene?.();
    };
  }, []);

  const submitQuote = (event) => {
    event.preventDefault();
    setFormSent(true);
    event.currentTarget.reset();
    window.setTimeout(() => setFormSent(false), 5000);
  };

  const closeMenu = () => setMenuOpen(false);
  const openLightbox = (src, details = null) => {
    setLightboxImage(src);
    setLightboxDetails(details);
  };

  return (
    <>
      <div className={`loader${loading ? '' : ' out'}`} id="loader">
        <div className="ld-logo">RATAN &nbsp;<b>IRON</b></div>
        <div className="ld-bar"><div className="ld-fill" /></div>
        <div className="ld-sub">Loading Experience…</div>
      </div>

      {activePage === 0 && (
        <nav id="nav">
          <button className="n-brand" onClick={() => goTo(0)} type="button">
            <img alt="Ratan Iron Company logo" src={logoSrc} />
            <span>RATANIRON</span>
          </button>
          <ul className="n-links">
            {navPages.map(({ page, index }) => (
              <li key={page.id}>
                <a
                  className={activePage === index ? 'on' : ''}
                  href={`#${page.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    goTo(index);
                  }}
                >
                  {page.label}
                </a>
              </li>
            ))}
          </ul>
          <button className="n-quote" onClick={() => goTo(5)} type="button">
            Contact Us <span aria-hidden="true">→</span>
          </button>
          <button
            aria-label="Toggle color theme"
            className="theme-toggle"
            onClick={toggleTheme}
            title="Toggle theme"
            type="button"
          >
            <span className="t-icon t-moon">🌙</span>
            <span className="t-icon t-sun">☀️</span>
          </button>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className={`burger${menuOpen ? ' x' : ''}`}
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span /><span /><span />
          </button>
        </nav>
      )}

      {activePage === 0 && (
        <nav aria-label="Mobile navigation" className={`m-drawer${menuOpen ? ' open' : ''}`}>
          {navPages.map(({ page, index }) => (
            <a
              className={activePage === index ? 'on' : ''}
              href={`#${page.id}`}
              key={page.id}
              onClick={(event) => {
                event.preventDefault();
                goTo(index);
                closeMenu();
              }}
            >
              {page.label}
            </a>
          ))}
          <button className="mobile-contact" onClick={() => goTo(5)} type="button">
            Contact Us <span aria-hidden="true">→</span>
          </button>
          <button className="mobile-theme" onClick={toggleTheme} type="button">
            <span>{theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}</span>
            <span>{theme === 'light' ? '🌙' : '☀️'}</span>
          </button>
        </nav>
      )}

      {activePage === 0 && !menuOpen && (
        <button
          aria-label="Go to Contact Us"
          className="contact-float"
          onClick={() => goTo(5)}
          title="Contact Us"
          type="button"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M4.5 5.5h15v13h-15z" fill="none" />
            <path d="m5.5 7 6.5 5 6.5-5" fill="none" />
            <path d="M5.5 18.5h13" fill="none" />
          </svg>
          <span className="contact-float-label">Contact</span>
        </button>
      )}

      {activePage === 0 && !menuOpen && (
        <a
          aria-label="Chat with Ratan Iron Company on WhatsApp"
          className="whatsapp-float"
          href="https://wa.me/917397744141"
          rel="noopener noreferrer"
          target="_blank"
          title="Chat with us on WhatsApp"
        >
          <svg aria-hidden="true" viewBox="0 0 32 32">
            <path
              d="M16 3.5a12.3 12.3 0 0 0-10.5 18.7L4 28l6-1.55A12.3 12.3 0 1 0 16 3.5Z"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
            <path
              d="M11.1 9.4c-.25-.55-.5-.56-.72-.57h-.62c-.22 0-.57.08-.87.4-.3.33-1.14 1.12-1.14 2.72s1.17 3.15 1.33 3.37c.16.22 2.3 3.6 5.58 4.9.78.34 1.39.54 1.87.69.79.25 1.5.21 2.07.13.63-.1 1.95-.8 2.23-1.57.28-.77.28-1.43.2-1.57-.08-.14-.3-.22-.64-.39-.33-.16-1.95-.96-2.25-1.07-.3-.11-.52-.16-.74.17-.22.33-.85 1.07-1.04 1.29-.19.22-.38.25-.71.08-.33-.17-1.41-.52-2.68-1.66-.99-.88-1.66-1.97-1.85-2.3-.19-.33-.02-.51.14-.68.14-.14.33-.38.5-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.01-2.43Z"
              fill="currentColor"
            />
          </svg>
        </a>
      )}

      <button
        aria-label={isAtPageTop ? 'Scroll to bottom of current page' : 'Scroll to top'}
        className="page-scroll-float"
        onClick={togglePageScroll}
        title={isAtPageTop ? 'Scroll to bottom' : 'Scroll to top'}
        type="button"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          {isAtPageTop
            ? <path d="M12 4v15m-7-7 7 7 7-7" />
            : <path d="M12 20V5m7 7-7-7-7 7" />}
        </svg>
      </button>

      <div aria-label="Page navigation" id="dots">
        {pages.map((page, index) => (
          <button
            aria-label={`Go to ${page.label}`}
            className={`dot${activePage === index ? ' on' : ''}`}
            key={page.id}
            onClick={() => goTo(index)}
            title={page.label}
            type="button"
          />
        ))}
      </div>

      <div id="app">
        <section className={`pg${activePage === 0 ? ' active' : ''}`} id="pg-home">
          <div className="hero">
            <video
              aria-hidden="true"
              autoPlay
              className="hero-video"
              loop
              muted
              playsInline
              poster="/assets/steel-workshop-poster.jpg"
              preload="metadata"
              ref={heroVideoRef}
            >
              <source src="/assets/steel-workshop.mp4" type="video/mp4" />
            </video>
            <div className="hero-copy">
              <p className="hero-eyebrow">Building with steel since 2016</p>
              <h1 className="hero-title">
                <span>{heroSlides[activeHeroSlide].start}</span>
                <span className="hero-title-highlight">{heroSlides[activeHeroSlide].highlight}</span>
                <span>{heroSlides[activeHeroSlide].end}</span>
              </h1>
              <p className="hero-description">{heroSlides[activeHeroSlide].detail}</p>
              <div className="hero-actions">
                <button
                  className="hero-explore"
                  onClick={() => goTo(2)}
                  title="Explore Ratan Iron products"
                  type="button"
                >
                  Explore Our Products <span aria-hidden="true">→</span>
                </button>
                <button
                  className="hero-about"
                  onClick={() => goTo(5)}
                  title="Request a quote from Ratan Iron"
                  type="button"
                >
                  Get a Quote
                </button>
              </div>
              <p className="hero-tagline">Strength in Every Steel. Trust in Every Deal.</p>
            </div>
            <div aria-label="Home hero slides" className="hero-slide-dots" role="group">
              {heroSlides.map((slide, index) => (
                <button
                  aria-label={`Show slide ${index + 1}: ${slide.highlight}`}
                  aria-pressed={activeHeroSlide === index}
                  className={`hero-slide-dot${activeHeroSlide === index ? ' is-active' : ''}`}
                  key={slide.highlight}
                  onClick={() => setActiveHeroSlide(index)}
                  type="button"
                />
              ))}
            </div>
          </div>

          <div className="strip" ref={stripRef}>
            {[
              { value: '500+', label: 'Happy Clients', description: 'Trusted for quality and service' },
              { value: '12+', label: 'Steel Products', description: 'Options for varied steel needs' },
              { value: '8+', label: 'Years Experience', description: 'Serving South India' },
              { value: '100%', label: 'Quality Assured', description: 'Quality-focused steel supply' },
            ].map(({ value, label, description }) => (
              <div className="strip-item" key={label}>
                <div className="s-num">{value}</div>
                <div className="s-lbl">{label}</div>
                <div className="s-desc">{description}</div>
              </div>
            ))}
          </div>

          <section className="why-section">
            <SectionHeading
              eyebrow="Why Choose Us"
              title={<>Unmatched Quality &amp;<br />Expert Guidance</>}
            >
              Discover unparalleled quality at Ratan Iron Company — your premier steel dealer
              and manufacturer, serving South India since 2016.
            </SectionHeading>
            <div className="why-grid">
              <WhyCard icon="🎯" number="01" title="Expert Guidance">
                Our experienced engineers provide detailed plans that empower better project decisions.
              </WhyCard>
              <WhyCard icon="🛡️" number="02" title="Quality Assurance">
                ISO 9001-2015 certified processes ensuring every product meets the highest standards.
              </WhyCard>
              <WhyCard icon="🚚" number="03" title="Timely Delivery">
                Reliable, on-time delivery across South India for bulk and retail orders of all sizes.
              </WhyCard>
              <WhyCard icon="💰" number="04" title="Competitive Pricing">
                Industry-best pricing with zero compromise on material grade or overall product quality.
              </WhyCard>
              <WhyCard icon="⚙️" number="05" title="Custom Solutions">
                Tailored steel solutions precisely aligned to your unique project specifications.
              </WhyCard>
              <WhyCard icon="🌱" number="06" title="Sustainable Practices">
                Contributing to a greener future through responsible eco-conscious steel manufacturing.
              </WhyCard>
            </div>
          </section>

          <SuppliersSection />
          <GoogleReviewsSection isActive={activePage === 0} />
          <section aria-label="Contact Ratan Iron Company" className="contact-section home-contact-section">
            <ContactContent formSent={formSent} idPrefix="home-contact" onSubmit={submitQuote} />
          </section>
          <Footer onNavigate={goTo} />
        </section>

        <section className={`pg${activePage === 1 ? ' active' : ''}`} id="pg-about">
          <div className="about-wrap">
            <header className="about-hero">
              <div className="about-hero-copy">
                <div className="sec-tag">About Ratan Iron</div>
                <h1 className="about-hero-title">Every <span>steel solution</span></h1>
                <p>
                  Ratan Iron Company is one of the leading steel manufacturers and suppliers in
                  South India, serving wholesale and retail customers with dependable quality,
                  consistent supply and customer-focused service.
                </p>
              </div>
              <div className="about-hero-mark" aria-hidden="true">
                <span>ISO</span>
                <strong>9001</strong>
                <small>2015 certified</small>
              </div>
            </header>

            <div className="about-grid">
              <div className="ab-img about-main-image">
                <img
                  alt="Industrial steel manufacturing facility"
                  src={photo('photo-1504307651254-35680f356dfd', 1000)}
                />
                <div className="ab-badge">
                  <div className="yr">2016</div>
                  <div className="yr-l">Founded</div>
                </div>
              </div>
              <div className="ab-text">
                <div className="sec-tag">Who We Are</div>
                <h2 className="sec-title">Strength in every<br />steel solution</h2>
                <p className="sec-sub">
                  <strong>Ratan Iron Company</strong> is one of the leading steel manufacturers
                  and suppliers in South India. Our principal activities include manufacturing
                  and trading iron and steel products on a wholesale and retail basis. We were
                  duly established in 2016 as a proprietorship firm.
                </p>
                <p className="sec-sub" style={{ marginTop: '.8rem' }}>
                  We hold two manufacturing units, <strong>M/s Lal Steel P Ltd</strong> and
                  <strong> M/s Palakkad Steel P Ltd</strong>, located in Palakkad district,
                  Kerala. We are pioneers in steel structural manufacturing with 50 years of
                  combined industry experience. Through our continued service to customers,
                  we are certified to <strong>ISO 9001:2015</strong> for our quality of service.
                </p>
                <div className="feat-list" style={{ marginTop: '1.5rem' }}>
                  <div className="feat">
                    <div className="feat-ico" aria-hidden="true">01</div>
                    <div>
                      <h4>Our Vision</h4>
                      <p>To contribute to society in every possible way through the best service and best quality.</p>
                    </div>
                  </div>
                  <div className="feat">
                    <div className="feat-ico" aria-hidden="true">02</div>
                    <div>
                      <h4>Our Mission</h4>
                      <p>Retain our customers, sustain our growth, and expand our service areas across South India.</p>
                    </div>
                  </div>
                  <div className="feat">
                    <div className="feat-ico" aria-hidden="true">03</div>
                    <div>
                      <h4>Our Promise</h4>
                      <p>Consistent quality, dependable supply and service built around every customer.</p>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem' }}>
                  <RedButton onClick={() => goTo(2)}>View Products</RedButton>
                  <GhostButton onClick={() => goTo(5)}>Contact Us</GhostButton>
                </div>
              </div>
            </div>

            <div className="about-trust-strip" aria-label="Company highlights">
              <div><strong>50+</strong><span>Years of expertise</span></div>
              <div><strong>2</strong><span>Manufacturing units</span></div>
              <div><strong>ISO</strong><span>9001:2015 certified</span></div>
              <div><strong>South India</strong><span>Service network</span></div>
            </div>

            <section aria-labelledby="quality-capability-title" className="about-capabilities">
              <div className="quality-panel">
                <div className="sec-tag">Quality &amp; Capability</div>
                <h2 className="sec-title" id="quality-capability-title">
                  Quality is built into every order
                </h2>
                <p>
                  From structural steel and pipes to coils, sheets, plates and beams, we combine
                  established manufacturing partnerships with careful stock planning and responsive
                  delivery. Every requirement is handled with a focus on material quality,
                  availability and long-term customer value.
                </p>
              </div>
              <div className="capability-list">
                <div>
                  <strong>01</strong>
                  <span><b>Wide product range</b> covering construction and industrial applications</span>
                </div>
                <div>
                  <strong>02</strong>
                  <span><b>Strong stock position</b> supported by an established distribution network</span>
                </div>
                <div>
                  <strong>03</strong>
                  <span><b>Certified service</b> aligned with ISO 9001:2015 quality practices</span>
                </div>
              </div>
            </section>

            <section aria-labelledby="about-partnership-title" className="about-partnership">
              <div className="sec-tag">Supplier Network &amp; Capacity</div>
              <h2 className="sec-title" id="about-partnership-title">
                Building Long-Term Steel Partnerships
              </h2>
              <div className="about-partnership-grid">
                <div className="partnership-story">
                  <p>
                    We are an authorized distributor of <strong>APL Apollo Tubes</strong> and a dealer for
                    <strong> SAIL, Vizag Steel, JSPL, AM/NS</strong>, and more.
                  </p>
                  <p>
                    Our stockyard supports a capacity of <strong>2,000 MT</strong>, monthly lifting
                    volume of <strong>5,000+ MT</strong>, and a yearly turnover of
                    <strong> Rs. 350 crore</strong>.
                  </p>
                  <p>
                    We are expanding our network and can support a monthly lifting capacity of
                    <strong> 500 MT of HR coils</strong>, with a focus on dependable partnership and
                    mutually beneficial growth.
                  </p>
                  <p>
                    We consider this opportunity a starting point for a long-term association.
                    We look forward to proposals that benefit both Ratan Iron Company and our
                    manufacturing partners.
                  </p>
                </div>
                <div className="supplier-panel">
                  <span>Trusted supply partners</span>
                  <div className="supplier-tags">
                    <strong>APL APOLLO</strong>
                    <strong>SAIL</strong>
                    <strong>Vizag Steel</strong>
                    <strong>JSPL</strong>
                    <strong>AM/NS</strong>
                  </div>
                </div>
              </div>
            </section>

            <div className="about-metrics">
              <div className="sec-tag">By the Numbers</div>
              <h2 className="sec-title" style={{ marginBottom: '1.5rem' }}>Our Track Record</h2>
              <div className="stats-row">
                {[
                  ['50+', 'Years of Expertise'],
                  ['2,000', 'MT Stock Capacity'],
                  ['5,000+', 'MT Monthly Volume'],
                  ['350 Cr', 'Annual Turnover'],
                ].map(([value, label]) => (
                  <div className="stat-box" key={label}>
                    <div className="num">{value}</div><div className="lbl">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-expertise">
              <div className="sec-tag">Our Expertise</div>
              <h2 className="sec-title" style={{ marginBottom: '2rem' }}>What We Offer</h2>
              <div className="why-grid">
                <WhyCard icon="🔩" number="MS" title="Mild Steel Products">
                  Complete range of MS billets, bars, angles and channels for all construction needs.
                </WhyCard>
                <WhyCard icon="🏗️" number="GI" title="GI &amp; Pipe Products">
                  Galvanised iron sheets, pipes and fittings resistant to corrosion and weather.
                </WhyCard>
                <WhyCard icon="📦" number="HR" title="HR &amp; GP Sheets">
                  High-quality hot-rolled and galvanised plain sheets for industrial and commercial use.
                </WhyCard>
                <WhyCard icon="🏢" number="NPB" title="Beams &amp; Structurals">
                  NPB, UC beams and steel structural sections for strong, reliable construction.
                </WhyCard>
                <WhyCard icon="🧱" number="TMT" title="TMT Bars &amp; Reinforcement">
                  Durable reinforcement steel for residential, commercial and infrastructure projects.
                </WhyCard>
                <WhyCard icon="🎨" number="CR" title="Coils &amp; Coated Sheets">
                  HR/CR coils, color coils, sheets and plates selected for varied industrial needs.
                </WhyCard>
              </div>
            </div>
          </div>
          <Footer copyrightOnly onNavigate={goTo} />
        </section>

        <section className={`pg${activePage === 2 ? ' active' : ''}`} id="pg-products">
          <div className="prod-wrap">
            <div className="prod-header">
              <div><div className="sec-tag">Our Range</div><h2 className="sec-title">Explore Our<br />Products</h2></div>
              <div className="prod-intro">
                <h3>Quality Steel. Reliable Supply. Stronger Foundations.</h3>
                <p>
                  At Ratan Iron Company, we understand that every strong structure begins with
                  the right materials. That&apos;s why we bring together a wide range of quality
                  iron and steel products to support construction, infrastructure and industrial
                  requirements.
                </p>
                <p>
                  Whether you&apos;re working on a residential project, a commercial building or a
                  large-scale industrial development, we are committed to providing the right
                  products, dependable service and a smooth purchasing experience.
                </p>
                <p>
                  From structural steel to reinforcement materials and steel pipes, we aim to be
                  your trusted partner for every project.
                </p>
              </div>
            </div>
            <div className="prod-grid" id="prodGrid">
              {products.map((product) => (
                <ProductCard
                  image={product.image}
                  key={product.name}
                  name={product.name}
                  onView={() => openLightbox(photo(product.image, 1400), {
                    name: product.name,
                    description: product.description,
                  })}
                />
              ))}
            </div>
            <section aria-labelledby="product-services-title" className="services-feature">
              <div className="services-feature-image">
                <img
                  alt="Steel products supplied for construction and industrial projects"
                  loading="lazy"
                  src={photo(products[0].image, 1200)}
                />
              </div>
              <div className="services-feature-content">
                <div className="sec-tag">Our Services</div>
                <h2 className="sec-title" id="product-services-title">More Than Just Steel Supply</h2>
                <p className="services-feature-intro">
                  At Ratan Iron Company, we believe good service is just as important as good
                  products. We focus on understanding your requirements and helping you source
                  the right materials for your projects.
                </p>
                <div className="services-list">
                  <article>
                    <h3>Iron &amp; Steel Product Supply</h3>
                    <p>We supply a wide range of iron and steel products for construction, infrastructure, fabrication and industrial requirements.</p>
                  </article>
                  <article>
                    <h3>Multiple Product Availability</h3>
                    <p>Find different categories of structural steel, reinforcement products, sheets, coils and pipes under one roof.</p>
                  </article>
                  <article>
                    <h3>Project-Based Requirements</h3>
                    <p>Whether you need materials for a small construction project or a large industrial requirement, we help you identify suitable products.</p>
                  </article>
                  <article>
                    <h3>Product Guidance</h3>
                    <p>Our team helps customers understand available product categories, specifications and sizes so they can make informed purchasing decisions.</p>
                  </article>
                  <article>
                    <h3>Bulk Order Enquiries</h3>
                    <p>We welcome bulk requirements from builders, contractors, fabricators, industries and commercial buyers.</p>
                  </article>
                  <article>
                    <h3>Customer-Focused Support</h3>
                    <p>From your first enquiry to product selection, we aim to make the purchasing process straightforward and convenient.</p>
                  </article>
                </div>
              </div>
            </section>
            <div className="prod-cta">
              <div>
                <h3>Need a Custom Order?</h3>
                <p>We accept bulk and custom specifications — all grades, all dimensions.</p>
              </div>
              <RedButton onClick={() => goTo(5)}>Request a Quote</RedButton>
            </div>
          </div>
          <Footer copyrightOnly onNavigate={goTo} />
        </section>

        <section className={`pg${activePage === 4 ? ' active' : ''}`} id="pg-gallery">
          <div className="gal-wrap">
            <div className="sec-tag">Our Work</div>
            <h2 className="sec-title">Gallery</h2>
            <p className="sec-sub" style={{ marginTop: '.5rem' }}>
              A glimpse into our manufacturing facility, product range, and delivery operations
              across South India.
            </p>
            <div className="gal-grid">
              {galleryImages.map(([alt, image]) => (
                <button
                  aria-label={`View ${alt}`}
                  className="g-item"
                  key={alt}
                  onClick={() => openLightbox(photo(image, 1400))}
                  type="button"
                >
                  <img alt={alt} src={photo(image, 800)} />
                  <div className="g-overlay"><div aria-hidden="true" className="g-zoom">⊕</div></div>
                </button>
              ))}
            </div>
          </div>
          <Footer copyrightOnly onNavigate={goTo} />
        </section>

        <section className={`pg contact-section${activePage === 5 ? ' active' : ''}`} id="pg-contact">
          <ContactContent formSent={formSent} idPrefix="contact-page" onSubmit={submitQuote} />
          <Footer onNavigate={goTo} />
        </section>

        <section className={`pg${activePage === 3 ? ' active' : ''}`} id="pg-weight">
          <WeightCalculator />
          <Footer copyrightOnly onNavigate={goTo} />
        </section>
      </div>

      <div
        aria-label="Image preview"
        aria-modal="true"
        className={`lightbox${lightboxImage ? ' show' : ''}`}
        id="lb"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setLightboxImage('');
            setLightboxDetails(null);
          }
        }}
        role="dialog"
      >
        <button
          aria-label="Close image preview"
          id="lb-x"
          onClick={() => {
            setLightboxImage('');
            setLightboxDetails(null);
          }}
          type="button"
        >
          ✕
        </button>
        {lightboxImage && lightboxDetails ? (
          <article className="lb-product-preview">
            <img alt={lightboxDetails.name} id="lb-product-img" src={lightboxImage} />
            <div className="lb-product-copy">
              <h2>{lightboxDetails.name}</h2>
              <p>{lightboxDetails.description}</p>
            </div>
          </article>
        ) : lightboxImage && (
          <img alt="Gallery preview" id="lb-img" src={lightboxImage} />
        )}
      </div>
    </>
  );
}

export default App;
