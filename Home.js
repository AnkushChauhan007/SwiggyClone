 import Header from "./Header"
 import FoodOption from "./FoodOption"
 import Grocery from "./Grocery"
 import DineOptions from "../DineOptions"
export default function Home(){
    return(<>
     <Header></Header>
            <FoodOption></FoodOption>
            <Grocery></Grocery>
          <DineOptions></DineOptions>
          </>
    )
}