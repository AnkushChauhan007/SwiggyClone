import { dineoutRestaurants } from "./DineData"
import DineCard from "./DineCard"
export default function DineOptions(){
    return(
      <div  className="w-[80%] mx-auto mt-20 mb-20">
        <p className="font-bold text-2xl" >Discover Best Restaurant for Dineout</p>
        <div className="flex flex-nowrap overflow-x-auto overflow-y-hidden mt-5 gap-4">
    {
        dineoutRestaurants.map((Restdata)=><DineCard key={Restdata.info.id} Restdata={Restdata}></DineCard>)
    }
        </div>
      </div>
    )
}