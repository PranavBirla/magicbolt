import CardFree from "./CardFree.jsx";
import CardPaidYearly1 from "./CardPaidYearly1.jsx";
import CardPaidYearly2 from "./CardPaidYearly2.jsx";
import CardPaidYearly3 from "./CardPaidYearly3.jsx";


const CardsYearly = () => {
    return (
        <div className="flex flex-col md:flex-row justify-center mt-10 mb-10">
            <CardFree/>
            <CardPaidYearly1/>
            <CardPaidYearly2/>  
            <CardPaidYearly3/>
        </div>
    )}


    export default CardsYearly