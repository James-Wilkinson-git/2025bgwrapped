import "./Card.css";
import CardFooter from "./CardFooter";
import RankingInfo from "./RankingInfo";
import RankedList from "./RankedList";

function DesignersCard({ username, designers }) {
  const topDesigners = designers.slice(0, 10);

  return (
    <div className="wrapped-card">
      <div className="card-content">
        <div className="card-header">
          <h2 className="year-label">2026 BG Wrapped</h2>
          <div className="card-title-row">
            <h1 className="card-title">Top Designers</h1>
            <RankingInfo
              label="Designers"
              id="designers-ranking-info"
              description="Score = 0.5 * (plays / highest designer play count) + 0.5 * (distinct games / highest designer game count). Each game counts once. Ties favor more games, then more plays."
            />
          </div>
          <p className="username">{username}</p>
        </div>

        <RankedList
          label="Designer"
          items={topDesigners}
          nameKey="designer"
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

export default DesignersCard;
