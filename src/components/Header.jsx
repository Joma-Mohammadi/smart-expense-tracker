
import { CiWallet } from "react-icons/ci";
export default function Header() {
  return (
    <div className='flex items-center gap-4'>
        <div className=' bg-linear-to-r from-indigo-500 to-purple-500  p-3 rounded-2xl text-white'>
            <CiWallet size={32} />
        </div>
        <div>
            <h1 className='text-2xl font-bold text-gray-800'> Smart Expense Tracker</h1>
            <p className='text-gray-500'>Track where every dollar goes.</p>
        </div>
    </div>
  )
}
