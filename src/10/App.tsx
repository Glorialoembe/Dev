



export default function App(){

    return (
        <div className="bg-gray-400 h-screen w-screen flex items-center place-content-center">
            <div className="bg-white w-55 h-80 flex flex-col rounded-lg shadow">

                <div className="relative">
                    <div className="bg-[#2c005c] h-25 max-w-full rounded-lg mx-2 my-2"></div>
                    <div className="flex items-center place-content-center">
                        <div className="bg-pink-400 h-17 w-17 rounded-full flex items-center absolute overflow-hidden -mt-4"></div>
                    </div>
                    
                </div>

                <div className="flex flex-col items-center mt-8">
                    <p className="text-[10px] font-bold">Luce LOEMBE</p>
                    <span className="text-xs text-violet-300 font-light">UX Designer</span>
                </div>

                <div className="flex items-center place-content-center gap-2 mt-2">
                    <div className="flex gap-2 bg-gray-300 rounded-lg px-2 py-1">
                        <span className="rounded-full h-3 w-3 bg-black -mx-2"></span>
                        <p className="text-[8px] font-medium">Figma Expert</p>
                    </div>
                    <p className="text-gray-400 text-[8px] rounded-full border h-4 w-5 text-center "> + 6 </p>
                </div>


                <div className="grid grid-cols-3 gap-6 items-center ml-4 mt-3 mr-2">
                    <div className="border-r border-slate-400">
                        <p className="text-[10px] font-bold">4.9</p>
                        <span className="text-[8px] text-slate-500">Rating</span>
                    </div>
                    <div className="border-r border-slate-400">
                        <p className="text-[10px] font-bold">$90K+</p>
                        <span className="text-[8px] text-slate-500">Earned</span>
                    </div>
                    <div className="flex-col items-center">
                        <p className="text-[10px] font-bold">$44/hr</p>
                        <span className="text-[8px] text-slate-500">Rate</span>
                    </div>

                </div>


                <div className="mt-4 flex gap-2 items-center place-content-center">
                    <div className="bg-blue-500 rounded-xl px-2 py-1">
                        <button className="text-white text-[12px]">
                            Hire Now
                        </button>
                    </div>
                    <div className="rounded-xl px-5 py-1 border border-gray-300">
                        <button className="text-[12px]">
                            Chat
                        </button>
                    </div>

                </div>
            </div>
        </div>
    )
}