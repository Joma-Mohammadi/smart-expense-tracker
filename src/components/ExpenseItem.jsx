export default function ExpenseItem({
  expense,
  onDelete
}) {

  const categoryColors = {
    food: "text-orange-500 bg-orange-100",
    Transport: "text-blue-600 bg-blue-100",
    Shopping: "text-green-600 bg-green-100",
    Bills: "text-pink-600 bg-pink-100",
    Entertainment: "text-purple-600 bg-purple-100",
    Other: "text-amber-600 bg-amber-100",
  };
  return (
    <div
      className=" group flex items-center justify-between bg-white rounded-2xl p-3 mb-3 transition hover:bg-gray-50" >

      <div className="flex items-center gap-3">
        <span
          className={`px-4 py-2 rounded-full font-semibold ${categoryColors[expense.category]
            }`}
        >
          {expense.category}
        </span>

        <h3 className="font-medium text-gray-800">
          {expense.title}
        </h3>
      </div>

      <div className="flex items-center gap-4">
        <p className="font-bold text-gray-700">
          ${expense.amount}
        </p>

        <button
          onClick={() => onDelete(expense.id)}
          className="opacity-0 group-hover:opacity-100 transition-all duration-200 text-gray-400 text-2xl leading-none cursor-pointer ">
          ×
        </button>
      </div>
    </div>
  );
}