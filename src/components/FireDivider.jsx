import React from "react";
function FireDivider() {
  return (
    <div className="fire-divider" aria-hidden="true">
      <span className="fd-line" />
      <span className="fd-flames">
        {[0, 1, 2, 3, 4].map((i) => (
          <span className="fd-flame" key={i}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 2h4v8h8v4h-8v8h-4v-8H2v-4h8z" />
            </svg>
          </span>
        ))}
      </span>
      <span className="fd-line" />
    </div>
  );
}

/* ============================================================
   Ambient ember particle field — same physics as the original
   canvas script, adapted to a React lifecycle.
   ============================================================ */

export default FireDivider;
