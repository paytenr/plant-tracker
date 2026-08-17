function  PlantCard({ name }) {
    return (
        <div className="plant-card">
            <h2>{name}</h2>

            <p>🌱 Growing</p>
            <p>Planted: --</p>
            <p>Expected harvest: --</p>

            <div className="ai-section">
                <h3>AI Estimate</h3>
                <p>-- days until harvest</p>
            </div>

            <div className="health-section">
                <h3>Plant Health</h3>
                <p>Not analyzed yet...</p>
            </div>

            <button className="view-button">View Plant</button>

        </div>
    );
}

export default PlantCard;