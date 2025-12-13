import { useState } from "react";

const CardFree = () => {
    return (
        <div className="shadow-2xl md:min-h-[1500px] md:max-w-[24%] rounded-2xl p-10">
            <div>
                <h2 className="font-bold">FREE PLAN</h2>
            </div>

            <div className="flex">
                <h3 className="relative top-3 font-bold text-xl">₹</h3>
                <h1 className="text-black text-7xl font-bold">Free</h1>
            </div>

            <div className="h-[0.1px] w-150px mt-5 mb-5 bg-gray-400"></div>

            <div className="flex text-[18px] font-medium mb-5 mt-5"><h3>✔️</h3><h1>1 X Google Business Profile</h1></div>
            <div className="flex text-[18px] font-medium mb-5 mt-5"><h3>✔️</h3><h1>Audit Report</h1></div>
            <div className="flex text-[18px] font-medium mb-5 mt-5"><h3>✔️</h3><h1>Magic QR </h1></div>
            <div className="flex text-[18px] font-medium mb-5 mt-5"><h3>✔️</h3><h1>Magic Link </h1></div>
            <div className="flex text-[18px] font-medium mb-5 mt-5"><h3>✔️</h3><h1>FREE Website </h1></div>

            <button className="bg-black text-white text-xs h-12 w-34 font-bold rounded-full cursor-pointer hover:bg-white hover:text-black border border-black mt-10 transition-colors duration-500">
                REGISTER
            </button>

        </div>
    )
}

export default CardFree
