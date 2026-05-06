export default function NotFound() {
    return(
        <div className="bg-[#65347d] h-screen w-screen flex flex-col justify-center items-center">
            <div>
                <h1 className="font-bold text-9xl p-4 text-white">
                    404
                </h1>
            </div>
            <div>
                <img
                 src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbABLIIzGZAJv5z_UK6h9XviBtq9Fu_HXS_Q&s" 
                 alt="cat laughing" 
                 width={200} height={200} 
                 className="rounded-full"
                 />
            </div>
            <p className="p-12 font-bold text-xl text-white">HAHAHAHA GANTS PAGE OLJ CHADKU</p>
        </div>
    )
}