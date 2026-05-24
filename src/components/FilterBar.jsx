import { FaRegTrashAlt } from "react-icons/fa";

export default function FilterBar({
  sortBy,
  setSortBy,
  clearAllExpenses,
  filterCategory,
  setFilterCategory,
}) {

  const categories = [
    "All",
    "food",
    "Transport",
    "Shopping",
    "Bills",
    "Entertainment",
    "Other",
  ];

  return (
    <div>
      {/* FILTER BAR */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-4 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">

        {/* CATEGORY BUTTONS */}
        <div className="flex flex-wrap gap-2 sm:gap-3 w-full lg:w-auto">
          {categories.map((item, index) => (
            <button
              key={index}
              onClick={() => setFilterCategory(item)}
              className={`px-3 py-2 rounded-full text-xs sm:text-sm font-medium transition
                ${
                  filterCategory === item
                    ? "bg-linear-to-r from-indigo-500 to-purple-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* SELECT + CLEAR */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full lg:w-auto">

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full sm:w-auto border border-indigo-300 rounded-xl px-4 py-2 outline-none text-sm"
          >
            <option value="Newest">
              Sort: Newest
            </option>

            <option value="High → Low">
              Amount: High → Low
            </option>

            <option value="Law → High">
              Amount: Law → High
            </option>

            <option value="A → Z">
              Title: A → Z
            </option>

            <option value="Z → A">
              Title: Z → A
            </option>
          </select>

          <button
            onClick={clearAllExpenses}
            className="flex items-center justify-center gap-2 text-gray-800 px-4 py-2 rounded-2xl border border-gray-200 hover:bg-gray-300 text-sm"
          >
            <FaRegTrashAlt />
            Clear all
          </button>

        </div>
      </div>
    </div>
  );
}