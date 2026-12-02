import "./Card.css";
import CardFooter from "./CardFooter";
import CardWatermark from "./CardWatermark";

function MechanicsCard({ username, mechanics }) {
  const topMechanics = mechanics.slice(0, 8);

  return (
    <div className="wrapped-card">
      <CardWatermark />
      <div className="card-content">
        <div className="card-header">
          <h2 className="year-label">2026 BG Wrapped</h2>
          <h1 className="card-title">Favorite Mechanics</h1>
          <p className="username">{username}</p>
        </div>

        <div className="tags-container">
          <div key="mechanic-header" className="tag-item">
            <div className="tag-header-content">
              <span className="tag-text">Mechanic</span>
              <span className="tag-count"># of Plays</span>
            </div>
          </div>
          {topMechanics.map((item, index) => (
            <div key={index} className="tag-item">
              <span className="tag-text">{item.mechanic}</span>
              <span className="tag-count">{item.count}</span>
            </div>
          ))}
        </div>
      </div>
      <CardFooter />
    </div>
  );
}

export default MechanicsCard;
