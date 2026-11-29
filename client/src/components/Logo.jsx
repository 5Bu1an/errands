// The Errands logo: "errands" as a wordmark in the app font (Geist), in blue.
// Used in the nav bar, the landing page and the login and sign-up pages.
import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ to, className = '' }) {
  return to ? (
    <Link to={to} className={`logo ${className}`} aria-label="Errands home">errands</Link>
  ) : (
    <span className={`logo ${className}`}>errands</span>
  );
}
