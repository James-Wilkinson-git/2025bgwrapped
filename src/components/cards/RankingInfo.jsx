function RankingInfo({ label, id, description }) {
  return (
    <div className="ranking-info">
      <button
        type="button"
        className="ranking-info-button"
        aria-label={`How ${label.toLowerCase()} are ranked`}
        aria-describedby={id}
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
      <span className="ranking-info-tooltip" id={id} role="tooltip">
        {description}
      </span>
    </div>
  );
}

export default RankingInfo;
