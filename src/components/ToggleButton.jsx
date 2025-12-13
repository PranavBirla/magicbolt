import React from 'react'
import { useState } from 'react'
import CardFree from './CardFree';
import CardsMonthly from './CardsMonthly.jsx';
import CardsYearly from './CardsYearly.jsx';

export default function PlanChange() {
    const [plan, setPlan] = useState('monthly');

    console.log(plan);


    return (
        <>
            <div className="w-full flex flex-col items-center">

                <div className="flex justify-center items-center bg-gray-100 rounded-full h-16 w-fit transition-colors duration-500">
                    <button
                        onClick={() => setPlan('monthly')}
                        className={`px-6 py-2 h-16 rounded-full font-medium transition-colors duration-500 ${plan === "monthly"
                                ? "bg-[#1354BC] text-white"
                                : "text-[#1354BC]"
                            }`}
                    >
                        Monthly
                    </button>

                    <button
                        onClick={() => setPlan('yearly')}
                        className={`px-6 py-2 h-16 rounded-full font-medium transition-colors duration-300 ${plan === "yearly"
                                ? "bg-[#1354BC] text-white"
                                : "text-[#1354BC]"
                            }`}
                    >
                        Yearly
                    </button>
                </div>

                <div className="w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-0 mt-10 transition-all duration-500">
                    {plan === "monthly" ? <CardsMonthly /> : <CardsYearly />}
                </div>

            </div>
        </>
    );




}




