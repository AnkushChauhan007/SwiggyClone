export default function DineCard({Restdata}){

    return(
<div className="flex-none">
    <a target="_blank" href={Restdata.cta.link}>
  <div className="relative w-60 h-40">
    <img
      className="w-full h-full object-cover border border-black rounded"
      src={"https://media-assets.swiggy.com/swiggy/image/upload/" + Restdata?.info?.mediaFiles[0]?.url}
      alt={Restdata?.info?.name}
    />

    {/* Gradient overlay at bottom */}
    <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/80 to-transparent rounded-b" />

    {/* Text on top of gradient */}
    <div className="absolute bottom-3 left-4 right-4 flex justify-between items-center text-white font-bold text-sm">
      <p className="truncate max-w-[60%]">{Restdata?.info?.name}</p>
      <p>{Restdata?.info?.rating?.value}</p>
    </div>
  </div>
  </a>
</div>

    )

}