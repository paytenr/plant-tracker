import './App.css'
import PlantCard from './PlantCard'

function App() {
  return(
    <div className="app">
      <h1>Plant Tracker</h1>
      <p>Keep track of your plants</p>

      <button className="add-button"> Add Plant </button>

      <div className="plant-container">

      <PlantCard name="Cucumber" />

      <PlantCard name="Green Pepper" />

      <PlantCard name="Okra" />

      </div>
    </div>
  );
}

export default App
