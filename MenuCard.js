
import { useState } from "react";
import Restinfo from "./Restinfo";

export default function MenuCard({menuItems,foodselected}){
  const [isOpen,setisOpen]=useState(true);
  
  if("categories" in menuItems)
  {
    return(
      <div className="w-[full]">
      <p className="text-2xl font-bold mb-7 mt-4">{menuItems.title}</p>
      <div>
        {
          menuItems.categories.map((items)=><MenuCard key={items?.title} menuItems={items} foodselected={foodselected}></MenuCard> )
        }
      </div>
       <div className="h-5 bg-gray-200"></div>
      </div>
    )
  }
  if(!isOpen)
  {  return( 
    <div className="w-full">
      <p className="text-2xl font-bold mb-7 mt-4">{menuItems.title}</p>
     <button className="text-2xl font-bold" onClick={()=>setisOpen(!isOpen)}>{isOpen?'^':'˅'}</button>
      <div className="h-5 bg-gray-200"></div> 
  </div>
  )
  }
  if(foodselected==='veg')
  {
    return(
        <>
  
 <div className="w-full">
      <p className="text-2xl font-bold mb-7 mt-4 ">{menuItems.title}</p>
     <button className="text-2xl font-bold" onClick={()=>setisOpen(!isOpen)}>{isOpen?'^':'˅'}</button>
  </div>
    {
  menuItems?.itemCards?.filter((food)=> "isVeg" in food?.card?.info).map((items)=><Restinfo key={items?.card?.info?.id} Restdata={items?.card?.info} ></Restinfo>)
    }
    <div className="h-5 bg-gray-200"></div>
</>
    )
  }
   if(foodselected==='nonveg')
  {
    return(
        <>
  
 <div className="w-full">
      <p className="text-2xl font-bold mb-7 mt-4 ">{menuItems.title}</p>
     <button className="text-2xl font-bold" onClick={()=>setisOpen(!isOpen)}>{isOpen?'^':'˅'}</button>
  </div>
    {
  menuItems?.itemCards?.filter((food)=>!("isVeg" in food?.card?.info)).map((items)=><Restinfo key={items?.card?.info?.id} Restdata={items?.card?.info} ></Restinfo>)
    }
    <div className="h-5 bg-gray-200"></div>
</>
    )
  }
  

 
  

return(
  <>
  
 <div className="w-full">
      <p className="text-2xl font-bold mb-7 mt-4 ">{menuItems.title}</p>
     <button className="text-2xl font-bold" onClick={()=>setisOpen(!isOpen)}>{isOpen?'^':'˅'}</button>
  </div>
    {
  menuItems?.itemCards?.map((items)=><Restinfo key={items?.card?.info?.id} Restdata={items?.card?.info} ></Restinfo>)
    }
    <div className="h-5 bg-gray-200"></div>
</>
)
}