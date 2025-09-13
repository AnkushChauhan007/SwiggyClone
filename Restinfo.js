import { useState } from "react";
import { addItems ,IncrementItems ,DecrementItems } from "./CardSlicer";
import {useDispatch, useSelector} from "react-redux";
export default function Restinfo({ Restdata }) {
 
  const dispatch =useDispatch();
  const items=useSelector(state=>state.cartslice.items);
  const element=items.find(item=>item.id===Restdata.id);
  const count=element? element.quantity:0;
  function handleAddItems()
  {
 
  dispatch(addItems(Restdata));
  }
  function handleIncrementItems()
  {
 
    dispatch(IncrementItems(Restdata));
  }
  function handleDecrementItems()
  {
  
  dispatch(DecrementItems(Restdata));
  }
  return (
    <>
    <div className="flex justify-between mt-4">
      <div className="w-[70%] mx-auto">
      <p className="text-xl font-semibold">{Restdata?.name}</p>
      <p className="font-semibold">{ "₹"+ Restdata?.defaultPrice/100}</p>
      <span>{Restdata?.ratings?.aggregatedRating?.rating}</span>
      <span>{"("+Restdata?.ratings?.aggregatedRating?.ratingCountV2+")"}</span>
      <p className="text-gray-700">{Restdata?.description}</p>
      </div>
      <div className="w-[20%] relative h-42">
        <img
          className="w-60 object-cover rounded-2xl"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            Restdata?.imageId
          }
        />
        {
          count===0?( <button  onClick={()=> handleAddItems()} className=" hover:text-black font-bold h-12 w-30 border-black  border-2 absolute bottom-0 left-15 bg-white text-green-500 px-4 py-2 ">
          ADD
        </button>):(<div className=" hover:text-black h-12 w-30 border-black  border-2 absolute bottom-0 left-15 bg-white font-bold text-green-500 px-4 py-2 flex text-2xl gap-4"> 
          <button onClick={()=>handleDecrementItems()}>-</button>
          <span >{count}</span>
          <button onClick={()=>handleIncrementItems()}>+</button>
        </div>)
        }
      </div>
     
    </div>
    <hr className="mt-3"></hr>
    </>
  );
}
