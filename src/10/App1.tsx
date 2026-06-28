

export default function App1(){
    
    return(
        <div className="bg-gray-400 h-screen w-screen flex items-center place-content-center">
            <div className="bg-white h-70 w-40 rounded-lg flex flex-col">
                <div className="relative">
                    <div className="bg-violet-400 h-20  max-w-full rounded-xl mx-1 my-1"></div>
                    <div className="rounded-full bg-blue-500 h-10 w-10 ml-5 absolute -bottom-4"></div>
                </div>
                    <div className="mt-4 flex flex-col ml-2">
                        <p className="text-[12px] font-bold">Eliel Mengue</p>
                        <span className="text-[6px] text-gray-500 font-light ">UI/UX Designer</span>
                    </div>

                    <div className="flex flex-row text-[5px] gap-1 mt-4 ml-4">
                        <div className="bg-gray-300 rounded-xl px-1 py-1 ">App Design</div>
                        <div className="bg-gray-300 rounded-xl px-1 py-1">Web Design</div>
                        <div className="bg-gray-300 rounded-xl px-1 py-1">Figma</div>
                        <div className="rounded-lg border border-gray-400 px-1 flex items-center">+4</div>
                    </div>
                    <div className="grid grid-cols-3 items-center place-content-center mt-4 ">
                        <div className="border-r border-gray-400 flex flex-col items-center ">
                            <p className=" text-[10px] font-bold">4.9</p>
                            <span className="text-[5px] font-light text-gray-500">Rating</span>
                        </div>
                        <div className="border-r border-gray-400 flex flex-col items-center">
                            <p className="text-[10px] font-bold">50+</p>
                            <span className="text-[5px] font-light text-gray-500">Clients</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="text-[10px] font-bold">$60/hr</p>
                            <span className="text-[5px] font-light text-gray-500">Rate</span>
                        </div>
                    </div>

                    <div className="mt-10 bg-black rounded-xl text-[10px] py-2 px-5 ml-4 mr-4">
                        <button className="text-white ml-5">Get in touch</button>
                    </div>
            </div>
        </div>
    )
}