     
import { Link } from 'react-router-dom';

export default function Header(){
    return(
<header className="bg-[#ff5200] font-serif ">
    <div className="items-centre flex justify-between container mx-auto py-8">
        <img className="w-40 h-12" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"></img>
        <div className=" items-center flex gap-12 text-white text-base font-bold">
            <a target="blank" href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
            <a target="blank" href="https://partner.swiggy.com/login#/swiggy">Partner with us</a>
            <a className="border rounded-xl border-white py-3 px-4">Get the App</a>
            <a className="border rounded-xl border-black py-3 px-4">Sign in</a>
        </div>
    </div>
    <div className="pt-16 pb-8 relative">
        <img className="h-110 w-60 absolute top-0 left-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>
        <img className="h-110 w-60 absolute top-0 right-0"  src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>
        <div className=" text-center container mx-auto max-w-[60%] text-5xl text-white font-bold ">Order Food & Groceries,Discover Best restaurant Swiggy it!!</div>
        <div className=" max-w-[60%] container mx-auto flex gap-4 mt-10 ">
            <input className="bg-white w-[40%] text-xl px-6 py-4 rounded-2xl" placeholder="India,Delhi"></input>
            <input className=" text-base bg-white w-[60%] px-6 py-4 rounded-2xl"placeholder="Search for Restaurant and more...."></input>
        </div>
    </div>
    <div className="max-w-[80%] container mx-auto flex">
         <Link to="/restaurant">
        <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"></img>
      </Link>
       <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1"><img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"></img></a>
       <a><img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"></img></a>
       <a><img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"></img></a>
    </div>
</header>
    )
}

