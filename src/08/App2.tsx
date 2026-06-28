import { IoHome } from "react-icons/io5";

export default function App2(){


    return(

        <div className="bg-blue-100 h-screen w-screen">
            <div className="grid grid-cols-2 p-6">
                <div className="flex gap-2 ">
                    <a href="/">
                         <IoHome size={25} />
                        <span>Home</span> 
                    </a>
                    
                </div>
                <div className="flex justify-around gap-2 text-white ">
                    <a href="/about">
                        <button className="border p-2 bg-black rounded-lg">About</button>
                    </a>
                     <a href="/login">
                        <button className="border p-2 bg-black rounded-lg">Login</button>
                    </a>
                    <a href="/signup">
                        <button className="border p-2 bg-black rounded-lg">SignUp</button>
                    </a>
                    
                     
                     
                </div>
               
            </div>
        </div>
    )
}