
export default function Button({ children }) {
  return (
    <button className="bg-linear-to-r from-indigo-500 to-purple-500 hover:bg-indigo-600 transition text-white px-6 py-3 rounded-xl font-medium shadow-md">
      {children}
    </button>
  );
}