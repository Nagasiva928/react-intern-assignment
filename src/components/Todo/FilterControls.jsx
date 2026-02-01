const FilterControls = ({ setFilter }) => {
  const btn =
    "px-4 py-1 text-sm rounded-full border text-blue-600 border-blue-600 hover:bg-blue-600 hover:text-white transition";

  return (
    <div className="flex justify-center gap-3">
      <button className={btn} onClick={() => setFilter("all")}>
        All
      </button>
      <button className={btn} onClick={() => setFilter("active")}>
        Active
      </button>
      <button className={btn} onClick={() => setFilter("completed")}>
        Completed
      </button>
    </div>
  );
};

export default FilterControls;
