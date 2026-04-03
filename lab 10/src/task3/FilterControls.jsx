function FilterControls({ currentFilter, onFilterChange }) {
  const filters = ['all', 'active', 'completed']
  return (
    <div className="task3-filters" role="group" aria-label="Filter tasks">
      {filters.map((f) => (
        <button
          key={f}
          type="button"
          className={currentFilter === f ? 'task3-filter task3-filter--active' : 'task3-filter'}
          onClick={() => onFilterChange(f)}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  )
}

export default FilterControls
