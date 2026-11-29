// Blurred, pulsing placeholders shown while content loads, instead of "Loading..." text.
// Each is shaped like what it stands in for, so the page doesn't jump when the data arrives.
import React from 'react';

/** A grey bar the size of a line of text. */
export function Bar({ width = '100%' }) {
  return <span className="skeleton-bar" style={{ width }} />;
}

/** A few lines of placeholder text, for loading inside a card. */
export function SkeletonLines({ lines = 3, label = 'Loading' }) {
  const widths = ['60%', '100%', '80%', '90%', '70%'];
  return (
    <div className="loading-blur skeleton-lines" role="status" aria-label={label}>
      {Array.from({ length: lines }, (_, i) => (
        <Bar key={i} width={widths[i % widths.length]} />
      ))}
    </div>
  );
}

/** Cards shaped like a listing card: badges, a title and two meta lines. */
export function SkeletonCards({ count = 3, grid = false, label = 'Loading' }) {
  const cards = Array.from({ length: count }, (_, i) => (
    <div key={i} className="card">
      <div className="row">
        <span className="badge plain">RIDE</span>
        <span style={{ marginLeft: 'auto' }}><Bar width={40} /></span>
      </div>
      <h3><Bar width="65%" /></h3>
      <p className="meta"><Bar width="85%" /></p>
      <p className="meta"><Bar width="45%" /></p>
    </div>
  ));
  return (
    <div className={`loading-blur${grid ? ' grid-2' : ''}`} role="status" aria-label={label}>
      {cards}
    </div>
  );
}

/** A plain grey block, e.g. where a map will appear. */
export function SkeletonBlock({ height = 300, label = 'Loading' }) {
  return <div className="loading-blur skeleton-block" style={{ height }} role="status" aria-label={label} />;
}
