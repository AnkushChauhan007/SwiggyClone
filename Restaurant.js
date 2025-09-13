import { useEffect, useState } from "react";
 import RestCard from "./RestCard";
export default function Restaurant(){
   
  const [Restdata , setrestdata]=useState([]);
    useEffect(()=>{
async function fetchdata(){
    const proxyserver="https://cors-anywhere.herokuapp.com/";
    const swiggy="https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
    const response=await fetch(proxyserver+swiggy);
  const data=await response.json();
  setrestdata(data?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
}
fetchdata();
    },[])
    
console.log(Restdata);
    return (
        <div className="flex flex-wrap mx-auto my-10 w-[80%] gap-5">
            {
                Restdata.map((restinfo)=><RestCard key={restinfo?.info?.id} restinfo={restinfo}></RestCard>)
            }
        </div>
    )

   
}

