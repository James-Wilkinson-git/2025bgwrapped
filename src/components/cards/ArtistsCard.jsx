import "./Card.css";
import CardFooter from "./CardFooter";
import RankingInfo from "./RankingInfo";
import RankedList from "./RankedList";

function ArtistsCard({ username, artists }) {
  const topArtists = artists.slice(0, 8);

  return (
    <div className="wrapped-card">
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

        <RankedList
          label="Artist"
          items={topArtists}
          nameKey="artist"
          columns={[
            { key: "gameCount", label: "Games" },
            { key: "count", label: "Plays" },
          ]}
        />
      </div>
      <CardFooter />
    </div>
  );
}

export default ArtistsCard;
