import "./Card.css";
import "./SharePoster.css";
import CardFooter from "./CardFooter";

export const SHARE_POSTER_WIDTH = 1080;
export const SHARE_POSTER_HEIGHT = 1920;
const FALLBACK_THUMBNAIL =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="70" height="70"><rect width="70" height="70" fill="%23667eea"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="14" fill="white" font-weight="bold">BGG</text></svg>';

const proxyImageUrl = (url) => {
  if (!url || url.startsWith("data:")) return url || FALLBACK_THUMBNAIL;
  return `https://bgg-app-backend-1.onrender.com/api/proxy-image?url=${encodeURIComponent(
    url,
  )}`;
};

function SharePoster({
  username,
  totalPlays,
  uniqueGames,
  games,
  designers,
  artists,
  mechanics,
  posterRef,
}) {
  const topGames = games.slice(0, 10);
  const topDesigners = designers.slice(0, 5);
  const topArtists = artists.slice(0, 5);
  const topMechanics = mechanics.slice(0, 5);

  const rankedList = (items, getName) =>
    items.map((item, index) => (
      <li className="share-poster-list-item" key={getName(item)}>
        <span className="share-poster-list-rank">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="share-poster-list-name">{getName(item)}</span>
      </li>
    ));

  const handleThumbnailError = (event) => {
    event.currentTarget.src = FALLBACK_THUMBNAIL;
  };

  const rankingSection = (title, items, getName) => (
    <section className="share-card-ranking" key={title}>
      <h2 className="share-card-ranking-title">{title}</h2>
      <ol className="share-card-ranking-list">
        {items.map((item, index) => (
          <li className="share-card-ranking-item" key={getName(item)}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span>{getName(item)}</span>
          </li>
        ))}
      </ol>
    </section>
  );

  return (
    <div className="wrapped-card share-card" ref={posterRef}>
      <div className="card-content share-card-content">
        <div className="card-header">
          <h2 className="year-label">2026 BG Wrapped</h2>
          <h1 className="card-title">Your Year in Games</h1>
          <p className="username">{username}</p>
        </div>

        <div className="share-card-stats">
          <div className="stat-item share-card-stat">
            <div className="stat-value">{totalPlays}</div>
            <div className="stat-label">Total plays</div>
          </div>
          <div className="stat-item share-card-stat">
            <div className="stat-value">{uniqueGames}</div>
            <div className="stat-label">Unique games</div>
          </div>
        </div>

        <section className="share-card-games">
          <h2 className="share-card-section-title">Top 10 plays</h2>
          <div className="share-card-game-list">
            {topGames.map((game, index) => (
              <div
                className="game-card share-card-game"
                key={game.gameId || game.gameName}
              >
                <div className="game-card-rank">#{index + 1}</div>
                <div className="game-card-image-wrapper">
                  <img
                    className="game-card-image"
                    crossOrigin="anonymous"
                    src={proxyImageUrl(game.thumbnail)}
                    alt={game.gameName}
                    onError={handleThumbnailError}
                  />
                </div>
                <div className="game-card-content">
                  <div className="game-card-name">{game.gameName}</div>
                  <div className="game-card-plays">{game.playCount} plays</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="share-card-rankings">
          {rankingSection("Designers", topDesigners, (item) => item.designer)}
          {rankingSection("Artists", topArtists, (item) => item.artist)}
          {rankingSection("Mechanics", topMechanics, (item) => item.mechanic)}
        </div>
      </div>
      <CardFooter />
    </div>
  );
}

export default SharePoster;
