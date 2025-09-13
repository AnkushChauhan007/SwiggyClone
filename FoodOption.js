import { Food } from "./Foodinfo"
import { FoodCard } from "./FoodCard"
export default function  FoodOption(){
    return (

<>
<div className="container mx-auto w-[80%] flex overflow-scroll mt-10">
{
    Food.map((foodData)=><FoodCard key={foodData.id} foodData={foodData}></FoodCard>)
}
    </div>
    </>
    )
}