import { useState } from "react";
import Button from "./Button.jsx";

export default function ExpenseForm({ onAddExpense, setTotalSpent, setTotoalEx, setHighestExpense }) {

  const [title, setTitle] = useState("");
  const [amount, setAmout] = useState("")
  const [category, setCategory] = useState("food");


  // error message state
  const [error, setError] = useState("");



  function handleSubmit(e) {
    e.preventDefault();

    const cleanTitles = title.trim();
    const cleanAmounts = Number(amount);

    if (!cleanTitles || !cleanAmounts || cleanAmounts <= 0) {
      setError("Please inter valid title and mount");
      return;
    }

    setError("");

    const newExpense = {
      id: Date.now(),
      title,
      amount,
      category,
    };

    onAddExpense(newExpense);
    setTotoalEx((prev) => prev + 1);
    setTotalSpent((prev) => Number(prev) + Number(amount))
    setHighestExpense((prev) =>
      Number(amount) > prev ? Number(amount) : prev);

    setTitle("");
    setAmout("");
    setCategory("food")

  }

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-sm border border-gray-100">
      
      <h2 className="text-lg sm:text-xl font-semibold mb-4 text-gray-800">
        Add expense
      </h2>

      {
        error && (
          <p className="text-red-600 text-sm mb-3">
            {error}
          </p>
        )
      }

      <form
        onSubmit={handleSubmit}
        className="flex flex-col lg:flex-row gap-4"
      >

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Coffee with friends"
          className="w-full flex-1 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400 text-sm sm:text-base"
        />

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmout(e.target.value)}
          placeholder="Amount"
          className="w-full lg:w-60 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400 text-sm sm:text-base"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full lg:w-60 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400 text-sm sm:text-base"
        >
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Other">Other</option>
        </select>

        <div className="w-full lg:w-auto">
          <Button type="submit">
            + Add
          </Button>
        </div>

      </form>
    </div>
  );
}