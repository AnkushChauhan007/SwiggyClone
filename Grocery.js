import { Groceriesinfo } from "./Groceryinfo"
import { GroceryCard } from "../GroceryCard"
export default function  Grocery(){
    return (

<div>
   <p className="font-bold  mt-10 ml-40 text-2xl">Shop Groceries on Instamart</p>
<div className="container mx-auto w-[80%] flex overflow-x-auto mt-5 gap-3">
{   
    Groceriesinfo.map((foodData)=><GroceryCard key={foodData.id} foodData={foodData}></GroceryCard>)
}
    </div>
    </div>
    )
}