import { useState } from "react";

function RankingInfo({ label, id, description }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <div className="ranking-info">
      <button
        type="button"
        className="ranking-info-button"
        aria-label={`How ${label.toLowerCase()} are ranked`}
        aria-expanded={isOpen}
        aria-controls={isOpen ? id : undefined}
        aria-describedby={isOpen ? id : undefined}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={handleKeyDown}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
      </button>
      {isOpen && (
        <span className="ranking-info-tooltip" id={id} role="tooltip">
          {description}
        </span>
      )}
    </div>
  );
}

export default RankingInfo;
