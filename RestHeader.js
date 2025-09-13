import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
export default function RestHeader() {
  const counter = useSelector((state) => state.cartslice.count);

  return (
    <div className="w-[80%] mt-6 flex mx-auto justify-between items-center bg-gray-200 sticky top-0 z-20 p-4">
      <div className="text-orange-500 text-3xl font-bold">Swiggy</div>
      <Link to="/checkout">
        <div className="bg-gray-200 text-3xl font-bold">
          Cart ({counter})
        </div>
      </Link>
    </div>
  )
}
