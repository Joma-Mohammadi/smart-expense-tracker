import React  from 'react'
import { HiOutlineDocumentCurrencyDollar } from "react-icons/hi2";
import { LuDollarSign, LuLayers3 } from "react-icons/lu";
import { IoIosTrendingUp } from "react-icons/io";


export default function Statistics({totalSpent,totalEx,highestExpense, totalCategory}) {
   
    const cards = [
        {
            title: "TOTAL EXPENSES",
            value: totalEx,
            icon: <HiOutlineDocumentCurrencyDollar className='text-blue-600' />,
        },
        {
            title: "TOTAL SPENT",
            value: `$${totalSpent}.00`,
            icon: <LuDollarSign className='text-blue-600' />,
        },
        {
            title: "HIGHEST EXPENSE",
            value:`$${highestExpense}.00`,
            icon: <IoIosTrendingUp className='text-blue-600' />,
        },
        {
            title: "CATEGORIES USED",
            value: totalCategory ,
            icon: <LuLayers3 className='text-blue-600' />,
        },
    ];


    
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
            {cards.map((cards, index) => (
                <div key={index}
                    className='bg-white rounded-3xl shadow-sm border border-gray-100 p-4'>
                   <div className='bg-indigo-100 w-10 h-10 rounded-2xl flex items-center justify-center text-indigo-500 mb-3'>{cards.icon}</div>
                   <p className='text-2xl font-bold text-gray-800'>{cards.value}</p>
                   <h2 className='text-gray-500 text-sm mt-1 tracking-wide'>{cards.title}</h2>
                </div>
            ))}
        </div>
    )
}
