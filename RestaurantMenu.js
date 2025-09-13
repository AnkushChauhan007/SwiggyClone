import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import MenuCard from "./MenuCard"
import RestCard from "./RestCard";
export default function RestaurantMenu(){
      const {id}=useParams();
      const [selected,setslected]=useState(null);
  const [Restdata , setrestdata]=useState([]);
    useEffect(()=>{
async function fetchdata(){
    const proxyserver="https://cors-anywhere.herokuapp.com/";
const swiggy=`https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
    const response=await fetch(proxyserver+swiggy);
  const d=await response.json();
const tempData = d?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
  const filtrData=tempData.filter((items)=> 'title' in items?.card?.card)
  
  setrestdata(filtrData);
  
}

fetchdata();
    },[])
   console.log(Restdata);
    return(
      <>
      <div className="w-[90%] text-center mt-6    mx-auto bg-gray-200  rounded-2xl  ">
        <p className="text-xl ">Search For Dishes</p>
      </div>
      <div className="w-[80%] mt-6  mx-auto">
  <button className={`py-2 px-8  mr-4 border rounded-2xl ${selected==="veg"?"bg-green-400":"bg-gray-300"}`} onClick={()=>setslected(selected==='veg'?null:'veg')}>Veg</button>
  <button className={`py-2 px-4 border rounded-2xl  ${selected==="nonveg"?"bg-red-400":"bg-gray-300"}` }onClick={()=>setslected(selected==='nonveg'?null:'nonveg')}>NonVeg</button>
  </div>
     <div className="w-[80%] mx-auto">
{
  Restdata.map((menuItems)=><MenuCard key={menuItems?.card?.card?.title} menuItems={menuItems?.card?.card} foodselected={selected}></MenuCard>)
}
     </div>
     </>
    )
}