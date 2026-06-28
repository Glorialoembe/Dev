import { GoHome } from "react-icons/go";



export default function App1(){

    return(
            <>
                <div className="bg-blue-100 min-h-screen min-w-screen">

                    <div className="flex justify-between  p-4">

                        <div className="text-lg font-bold flex gap-2">
                            <a href="/"><GoHome size={25}/></a> 
                            
                        </div>
                        

                        <div className="flex justify-around gap-4 text-lg">
                             <div className="font-bold">
                                <a href="">About</a>   
                             </div>
                             <button className="border font-bold bg-slate-700 rounded-lg shadow text-red-300 px-2 py-2">
                               <a href=""> Login</a>
                             </button>
                             <button className="border font-bold rounded-lg shadow text-whith px-2 py-2">
                              <a href="">SignUp</a>  
                           </button>
                        </div>
                       
                    </div>
                       
                </div>
            </>
    )
}