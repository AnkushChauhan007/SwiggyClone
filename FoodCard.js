export function FoodCard({foodData}){
    return(
        <>
  
        <img className="h-40 w-50" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+foodData?.imageId}></img>
    
        </>
    )
}