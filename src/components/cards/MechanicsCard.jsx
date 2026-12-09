import "./Card.css";
import CardFooter from "./CardFooter";
import RankedList from "./RankedList";

function MechanicsCard({ username, mechanics }) {
  const topMechanics = mechanics.slice(0, 10);

  return (
    <div className="wrapped-card">
      <div className="card-content">
        <div className="card-header">
          <h2 className="year-label">2026 BG Wrapped</h2>
          <h1 className="card-title">Favorite Mechanics</h1>
          <p className="username">{username}</p>
        </div>

        <RankedList
          label="Mechanic"
          items={topMechanics}
          nameKey="mechanic"
          columns={[{ key: "count", label: "Plays" }]}
        />
      </div>
      <CardFooter />
    </div>
  );
}

export default MechanicsCard;
