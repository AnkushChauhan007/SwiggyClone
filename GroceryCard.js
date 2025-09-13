export function GroceryCard({foodData}){
    return(
        <div className="flex-none">
 

        <img className="h-40 w-30 object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+foodData?.imageId}></img>
      <h2 className="text-center">{foodData?.action.text}</h2>
    
       </div>
        
    )
}