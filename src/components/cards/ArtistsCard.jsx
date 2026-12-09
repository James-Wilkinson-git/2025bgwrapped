import "./Card.css";
import CardFooter from "./CardFooter";
import CardWatermark from "./CardWatermark";
import RankingInfo from "./RankingInfo";

function ArtistsCard({ username, artists }) {
  const topArtists = artists.slice(0, 8);

  return (
    <div className="wrapped-card">
      <CardWatermark />
      <div className="card-content">
        <div className="card-header">
          <h2 className="year-label">2026 BG Wrapped</h2>
          <div className="card-title-row">
            <h1 className="card-title">Top Artists</h1>
            <RankingInfo
              label="Artists"
              id="artists-ranking-info"
              description="Score = 0.5 * (plays / highest artist play count) + 0.5 * (distinct games / highest artist game count). Each game counts once. Ties favor more games, then more plays."
            />
          </div>
          <p className="username">{username}</p>
        </div>

        <div className="tags-container">
          <div key="artist-header" className="tag-item">
            <div className="tag-header-content">
              <span className="tag-text">Artist</span>
              <span className="tag-count"># Games</span>
              <span className="tag-count"># Plays</span>
            </div>
          </div>
          {topArtists.map((item, index) => (
            <div key={index} className="tag-item">
              <span className="tag-text">{item.artist}</span>
              <span className="tag-count">{item.gameCount}</span>
              <span className="tag-count">{item.count}</span>
            </div>
          ))}
        </div>
      </div>
      <CardFooter />
    </div>
  );
}

export default ArtistsCard;
