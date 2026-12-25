const StatsCard = ({ icon, variant, label, value }) => {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${variant}`}>{icon}</div>
      <div>
        <p>{label}</p>
        <h2>{value ?? 0}</h2>
      </div>
    </div>
  );
};

export default StatsCard;
