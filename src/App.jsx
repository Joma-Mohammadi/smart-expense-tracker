import { useState } from 'react'
import './App.css'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import FilterBar from './components/FilterBar'
import Header from './components/Header'
import Statistics from './components/Statistics'

function App() {
  const [items, setItems] = useState([])
  const [totalEx, setTotoalEx] = useState(0);
  const [totalSpent, setTotalSpent] = useState(0)
  const [highestExpense, setHighestExpense] = useState(0);

  const totalCategory = new Set(items.map(item => item.category)).size;
  // filrterCategory //////
  const [filterCategory, setFilterCategory] = useState("All")

  let filteredItmes = filterCategory === "All"
    ? items
    : items.filter((item) => item.category === filterCategory)

  // sort ///////////////////////

  const [sortBy, setSortBy] = useState("Newest");

  let sortedItems = [...filteredItmes];

  if (sortBy === "High → Low") {
    sortedItems.sort((a, b) => b.amount - a.amount);
  }

  if (sortBy === "Law → High") {
    sortedItems.sort((a, b) => a.amount - b.amount);
  }

  if (sortBy === "A → Z") {
    sortedItems.sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  if (sortBy === "Z → A") {
    sortedItems.sort((a, b) =>
      b.title.localeCompare(a.title)
    );
  }

  function addExpense(item) {
    setItems((prev) => [...prev, item])
  }
  function deleteExpense(id) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }


  function clearAllExpenses() {
    const isConfirm = window.confirm(
      "Are you sure you want to delete all expenses?"
    );
    if (isConfirm) {
      setItems([]);

      setTotoalEx(0);
      setTotalSpent(0);
      setHighestExpense(0);
    }


  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-4">
        <Header />
        <Statistics items={items} totalSpent={totalSpent} totalEx={totalEx} highestExpense={highestExpense} totalCategory={totalCategory} />
        <ExpenseForm onAddExpense={addExpense} setTotalSpent={setTotalSpent} setTotoalEx={setTotoalEx} setHighestExpense={setHighestExpense} />
        <FilterBar sortBy={sortBy}
          setSortBy={setSortBy} clearAllExpenses={clearAllExpenses} filterCategory={filterCategory}
          setFilterCategory={setFilterCategory} />
        <ExpenseList expenses={sortedItems}
          onDelete={deleteExpense} />
      </div>
    </div>
  )
}

export default App