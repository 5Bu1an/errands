// The first page logged-out visitors see: what Errands is, how it works, and where to sign up.
// Logged-in users skip it and go straight to the listings.
// Layout inspired by TaskRabbit's home page: big centred headline, then categories.
import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import Logo from '../../components/Logo';

// Simple line icons, drawn inline so there's nothing extra to load.
const ICONS = {
  car: 'M5 17h14M6 17v2m12-2v2M4 13l2-5a2 2 0 0 1 2-1h8a2 2 0 0 1 2 1l2 5v4H4v-4zm3 1h.01M17 14h.01',
  bag: 'M6 8h12l-1 12H7L6 8zm3 0V6a3 3 0 0 1 6 0v2',
  plane: 'M2 16l20-7-7 13-3-6-6-3zm10 0l3-3',
  box: 'M3 7l9-4 9 4-9 4-9-4zm0 0v10l9 4m-9-14l9 4m9-4v10l-9 4m0-10v10',
  hand: 'M7 11V6a1.5 1.5 0 0 1 3 0v5m0-6a1.5 1.5 0 0 1 3 0v6m0-5a1.5 1.5 0 0 1 3 0v7a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-3-4a1.5 1.5 0 0 1 2.2-2L7 14',
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={ICONS[name]} />
    </svg>
  );
}

const CATEGORIES = [
  {
    name: 'Rides',
    icon: 'car',
    text: 'Driving somewhere anyway? Post your empty seats. Need a lift? Ask to join someone already going.',
    examples: ['Campus to downtown', 'Weekend trip home', 'Ride to the mall', 'Late class pickup'],
  },
  {
    name: 'Groceries',
    icon: 'bag',
    text: 'Share a trip to Walmart, Superstore or Costco, or ask someone who’s already going to grab a few things.',
    examples: ['Walmart run', 'Superstore trip', 'Costco split', 'Pharmacy pickup'],
  },
  {
    name: 'Airport',
    icon: 'plane',
    text: 'Catch a ride to or from the airport at the start and end of term, without paying for a taxi.',
    examples: ['Flight home for reading week', 'Arrivals pickup', 'Bus station drop-off'],
  },
  {
    name: 'Moving',
    icon: 'box',
    text: 'Moving rooms or heading home for the summer? Find someone with a car, or an extra pair of hands.',
    examples: ['Move-out day', 'Carry a couch', 'Storage run', 'Residence to apartment'],
  },
  {
    name: 'Quick help',
    icon: 'hand',
    text: 'Small tasks other students can help with: dropping something off, picking something up, lending a hand.',
    examples: ['Drop off a parcel', 'Pick up a print job', 'Return a library book'],
  },
];

const STEPS = [
  ['Post or browse', 'Offer a ride or post a task, or look through what other students need.'],
  ['Match and chat', 'Ask to join, or choose who to accept. Then sort out the details in chat.'],
  ['Go and rate', 'Share trip updates on the way, then rate each other when it’s done.'],
];

const TRUST = [
  ['Ratings after every trip', 'Everyone who takes part rates the others, so you can see who’s reliable.'],
  ['Chat before you go', 'Agree on the pickup spot and time before anyone gets in a car.'],
  ['Reports reach real admins', 'Anything that feels off can be reported, and admins can remove it.'],
];

export default function LandingPage() {
  const [active, setActive] = useState(0);

  if (localStorage.getItem('accessToken')) {
    return <Navigate to="/listings" replace />;
  }

  const category = CATEGORIES[active];

  return (
    <div className="landing">
      <header className="landing-top">
        <Logo />
        <nav className="row">
          <Link to="/login" className="landing-login">Log in</Link>
          <Link to="/signup" className="btn small landing-pill">Sign up</Link>
        </nav>
      </header>

      <main>
        <section className="landing-hero">
          <h1>
            Rides and errands, <span className="landing-highlight">shared</span> between students
          </h1>
          <p className="subtitle">Get a lift, fill your empty seats, or lend a hand on campus.</p>
          <Link to="/signup" className="btn landing-hero-button">Sign up free</Link>

          <div className="landing-tabs" role="tablist" aria-label="What Errands is for">
            {CATEGORIES.map((item, i) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={i === active ? 'on' : ''}
                onClick={() => setActive(i)}
              >
                <span className="landing-tab-icon"><Icon name={item.icon} /></span>
                {item.name}
              </button>
            ))}
          </div>

          <div className="landing-chips">
            {category.examples.map((example) => (
              <Link key={example} to="/signup" className="landing-chip">{example}</Link>
            ))}
          </div>
        </section>

        <section className="landing-feature" role="tabpanel" aria-label={category.name}>
          <div className="landing-feature-card">
            <span className="landing-feature-icon"><Icon name={category.icon} /></span>
            <h2>{category.name}</h2>
            <p>{category.text}</p>
            <Link to="/signup" className="btn">Get started</Link>
          </div>
        </section>

        <section className="landing-section" aria-labelledby="how-it-works">
          <h2 id="how-it-works">How it works</h2>
          <ol className="landing-steps">
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <span className="landing-step-number">{i + 1}</span>
                <h3>{title}</h3>
                <p className="meta">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="landing-section landing-trust" aria-labelledby="trust">
          <h2 id="trust">Built for students who look out for each other</h2>
          <div className="landing-trust-grid">
            {TRUST.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p className="meta">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="landing-cta">
          <h2>Going somewhere? Someone needs a seat.</h2>
          <p>It's free, and it takes a minute to sign up.</p>
          <Link to="/signup" className="btn landing-cta-button">Create your account</Link>
        </section>
      </main>

      <footer className="landing-footer meta">Made by students, for students</footer>
    </div>
  );
}
