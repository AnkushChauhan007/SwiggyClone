import { Outlet } from "react-router-dom"
import RestHeader from "./RestHeader"

export default function SecondaryHeader()
{
    return(
        <>
        <RestHeader></RestHeader>
       <Outlet></Outlet>
        </>
    )
}