
import { FaRegHeart } from "react-icons/fa6";
import { TbMessage } from "react-icons/tb";
import { IoIosSend } from "react-icons/io";
import { FaRegBookmark } from "react-icons/fa";
import profile  from '../../public/profil.webp'

export default function App(){


    return(

        <div className="bg-blue-300 h-screen w-screen flex items-center place-content-center grid grid-cols-3 ">
            <div className="h-90 w-90 bg-white rounded-lg flex flex-col ml-8 mb-50  ">

              <div className=" flex gap-2 h-8 mt-3">
                 <div className="h-6 w-6 rounded-full bg-blue-500 mt-2 ml-2 "><img 
        src={profile}
        alt="Profile picture"
        />
        </div>
                    <div className="flex flex-col  mt-1 ">
                        <p className="text-[10px] font-bold">@vitalityhub</p> 
                        <span className="text-[8px] font-light">columado, indonesia</span> 
                    </div>
              </div>
              
              <div className="flex flex-col flex-1 bg-gray-200 mt-2 place-content-end ">
                
                  <p className="  tracking-tighter text-[15px] font-bold text-blue-400 leading-4 ml-3 mb-4">10-minute <br /> workouts for <br />  busy worker</p>
              </div>

              <div className="h-8 grid grid-cols-2 mt-2 mx-2">
                 <div className="flex gap-2">
                     <FaRegHeart />
                     <TbMessage />
                     <IoIosSend />
                 </div>

                 <div className=" flex place-content-end ">
                     < FaRegBookmark />
                 </div>
              </div>
                 
            </div>
                  <div className="h-90 w-90 bg-white rounded-lg flex flex-col mr-8 mb-50 ">

              <div className=" flex gap-2 h-8 mt-3">
                 <div className="h-6 w-6 rounded-full bg-pink-500 mt-2 ml-2 "></div>
                    <div className="flex flex-col  mt-1 ">
                        <p className="text-[10px] font-bold">@vitalityhub</p> 
                        <span className="text-[8px] font-light">columado, indonesia</span> 
                    </div>
              </div>
              
              <div className="flex flex-col flex-1 bg-violet-300  mt-2 place-content-end ">
                  <p className="  tracking-tighter text-[15px] font-bold text-blue-400 leading-4 ml-3 mb-4">10-minute <br /> workouts for <br />  busy worker</p>
              </div>

              <div className="h-8 grid grid-cols-2 mt-2 mx-2">
                 <div className="flex gap-2">
                     <FaRegHeart />
                     <TbMessage />
                     <IoIosSend />
                 </div>

                 <div className=" flex place-content-end ">
                     < FaRegBookmark />
                 </div>
              </div>
                 
            </div>  
            
            <div className="h-90 w-90 bg-white rounded-lg flex flex-col mr-8 mb-50 ">

              <div className=" flex gap-2 h-8 mt-3">
                 <div className="h-6 w-6 rounded-full bg-red-400 mt-2 ml-2 "></div>
                    <div className="flex flex-col  mt-1 ">
                        <p className="text-[10px] font-bold">@vitalityhub</p> 
                        <span className="text-[8px] font-light">columado, indonesia</span> 
                    </div>
              </div>
              
              <div className="flex flex-col flex-1 bg-pink-300  mt-2 place-content-end ">
                  <p className="  tracking-tighter text-[15px] font-bold text-blue-400 leading-4 ml-3 mb-4">10-minute <br /> workouts for <br />  busy worker</p>
              </div>

              <div className="h-8 grid grid-cols-2 mt-2 mx-2">
                 <div className="flex gap-2">
                     <FaRegHeart />
                     <TbMessage />
                     <IoIosSend />
                 </div>

                 <div className=" flex place-content-end ">
                     < FaRegBookmark />
                 </div>
              </div>
                 
            </div>  
            
        </div>

        
    )
}