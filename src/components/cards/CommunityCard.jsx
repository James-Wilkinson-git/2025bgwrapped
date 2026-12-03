import React from "react";
import "./Card.css";
import CardFooter from "./CardFooter";
import CardWatermark from "./CardWatermark";

const getCount = (value) => {
  const count = Number(value);
  return Number.isFinite(count) ? Math.max(count, 0) : 0;
};

const getPopularityScore = (game) =>
  Math.log1p(getCount(game.playCount)) * Math.log1p(getCount(game.playerCount));

function CommunityCard({ games }) {
  if (!games || games.length === 0) {
    return null;
  }

  const rankedGames = [...games].sort((a, b) => {
    const scoreDifference = getPopularityScore(b) - getPopularityScore(a);
    if (scoreDifference !== 0) return scoreDifference;
    return getCount(b.playerCount) - getCount(a.playerCount);
  });

  const fallbackImage =
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="70" height="70"><rect width="70" height="70" fill="%23f093fb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="14" fill="white" font-weight="bold">BGG</text></svg>';

  const proxyImageUrl = (url) => {
    if (!url || url.startsWith("data:")) return url;
    return `https://bgg-app-backend-1.onrender.com/api/proxy-image?url=${encodeURIComponent(
      url,
    )}`;
  };

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = fallbackImage;
  };

  return (
    <div className="wrapped-card">
      <CardWatermark />
      <div className="card-content">
        <div className="card-header">
          <h2 className="year-label">2026 BG Wrapped</h2>
          <h1 className="card-title">Global Stats</h1>
          <p className="username">Most Popular Games Across the Community</p>
        </div>
        <div className="games-showcase">
          {rankedGames.slice(0, 10).map((game, index) => (
            <div key={game._id} className="game-card">
              <div className="game-card-rank">#{index + 1}</div>
              <div className="game-card-image-wrapper">
                <img
                  src={proxyImageUrl(game.thumbnail) || fallbackImage}
                  alt={game.gameName}
                  className="game-card-image"
                  onError={handleImageError}
                />
              </div>
              <div className="game-card-content">
                <div className="game-card-name">{game.gameName}</div>
                <div className="game-card-plays">
                  🎯 {game.playCount} plays across {game.playerCount} gamers
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <CardFooter />
    </div>
  );
}

export default CommunityCard;
