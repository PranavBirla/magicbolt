import CardFree from "./CardFree.jsx";
import CardPaidMonthly1 from "./CardPaidMonthly1.jsx";
import CardPaidMonthly2 from "./CardPaidMonthly2.jsx";
import CardPaidMonthly3 from "./CardPaidMonthly3.jsx";

const CardsMonthly = () => {
    return (
        <div  className='flex flex-col md:flex-row justify-center mt-10 mb-10'>
            <CardFree/>
            <CardPaidMonthly1/>
            <CardPaidMonthly2/>
            <CardPaidMonthly3/>
        </div>
    )}


    export default CardsMonthly