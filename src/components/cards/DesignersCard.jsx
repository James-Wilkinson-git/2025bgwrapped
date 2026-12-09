import "./Card.css";
import CardFooter from "./CardFooter";
import CardWatermark from "./CardWatermark";
import RankingInfo from "./RankingInfo";

function DesignersCard({ username, designers }) {
  const topDesigners = designers.slice(0, 8);

  return (
    <div className="wrapped-card">
      <CardWatermark />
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

        <div className="tags-container">
          <div key="designer-header" className="tag-item">
            <div className="tag-header-content">
              <span className="tag-text">Designer</span>
              <span className="tag-count"># Games</span>
              <span className="tag-count"># Plays</span>
            </div>
          </div>
          {topDesigners.map((item, index) => (
            <div key={index} className="tag-item">
              <span className="tag-text">{item.designer}</span>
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

export default DesignersCard;
