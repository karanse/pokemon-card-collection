import { types } from "./Data"
import "./Filter.css"

const FilterType = ({ selectedType, setSelectedType }) => {
  return (
    <div className="filter-container">
      <button onClick={() => setSelectedType(null)}>All</button>
      {types.map((type) => (
        <button
          key={type.split(" ")[1]}
          className={`filter-badge ${selectedType === type.split(" ")[1] ? "active" : "" }`}
          onClick={() => setSelectedType(type.split(" ")[1])}
        >{type}
        </button>
      ))}
    </div>
  )
}
export default FilterType;
