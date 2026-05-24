
import ExpenseItem from "./ExpenseItem";
import { GrInbox } from "react-icons/gr";


export default function ExpenseList({expenses = [] ,onDelete
  
}) {


  return (
    <div className=" bg-gray-200 rounded-3xl p-8 shadow-sm   min-h-75">
      {expenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-center py-16">
          < GrInbox size={55} className="text-gray-400 mb-4" />

          <h2 className="text-2xl font-semibold text-gray-700">
            No expenses yet
          </h2>

          <p className="text-gray-400 mt-2">
            Add your first expense to get started.
          </p>
        </div>
      ) : (
        expenses.map((expense) => (
          <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete}/>
        ))
      )}
    </div>
  );
}