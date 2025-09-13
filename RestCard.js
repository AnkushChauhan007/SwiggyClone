
import { Link } from "react-router-dom";

export default function  RestCard({restinfo}){
    return(
      <Link to={"/city/delhi/"+restinfo?.info?.id}>
        <div  className="max-w-[280px] mb-3 transform transition duration-200 hover:scale-95" >
<img className="w-70 h-45 object-cover rounded-xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+restinfo.info.cloudinaryImageId}></img>
  <div className="w-[95%] mx-auto">
    <div className="font-bold text-lg ">{restinfo?.info?.name}</div>
    <div className="flex gap-2">
         <svg xmlns="http://www.w3.org/2000/svg"
       viewBox="0 0 24 24"
       fill="currentColor"
       className="w-5 h-5 text-green-500 mt-1">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 
             5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"/>
  </svg>
    <span className=" font-bold text-sm">{restinfo.info.avgRating}</span>
    <span className="text-sm font-semibold">{restinfo.info.sla.slaString}</span>
    </div>
  </div>
  <div className="text-gray-500 text-sm mb-1">{restinfo.info.cuisines.join(" ")}

  </div>
   </div>
   </Link>
    )
}