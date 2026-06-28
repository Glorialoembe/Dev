

import { useState } from 'react';
import { CiMenuFries } from "react-icons/ci";
import { TfiClose } from "react-icons/tfi";


export default function App4(){

    const [isOpen, setIsOpen] = useState(false)
    const liens = [ "Features", "method", "princing", "changelog"]

    function gererClick(){
        setIsOpen(!isOpen)
    }

    return(
        <div className='min-h-screen bg-gradient-to-b from-[#eef2f7] via-[#e2e8f9] to-[#cbd5e1] font-sans antialiased text-slate-800 relative overflow-hidden'>
           <div className='absolute inset-0  bg-center opacity-10 mix-blend-overlay pointer-events-none'></div>
          
                <header className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between relative z-10'>
                     <div className='flex items-center space-x-2'>
                       <span className='font-semibold text-lg tracking-tight text-slate-900'>SkyExplorer</span>
                    </div>
                      <nav className='hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600'>
                        <ul className='flex gap-8'> 
                            { liens.map((lien)=>(
                               <li key={lien}>
                                 <a href='#' className='hover:text-slate-900 transition-colors'>{lien}</a>
                               </li> 
                            ))}
                        </ul>
                      </nav>
                     <div>
                        <button className='hidden bg-white/80 backdrop-blur-sm border border-slate-200 text-slate-700 px-5 py-1.5 rounded-lg text-sm font-medium shadow-sm hover:bg-white transition-all md:inline-block'>
                            Log in
                        </button>
                     </div>

                     <button onClick={ gererClick } className='md:hidden font-medium'>
                            { isOpen? <TfiClose size={24} /> : <CiMenuFries size={24} />}
                     </button>
                 </header>

                   {isOpen && (
                        <ul className='flex flex-col items-center md:hidden p-4 text-lg font-light'>
                            {liens.map((lien) => (
                                <li key={lien} className='py-2 '>
                                 <a href='#' className='hover:text-slate-900 transition-colors'>{lien}</a>
                               </li> 
                            ))}
                        </ul>
                     )}

                 <main className='max-w-4xl mx-auto px-4 pt-32 pb-20 text-center relative z-10 flex flex-col items-center justify-center'>
                    <h1 className='text-4xl md:text-5xl font-normal tracking-tight text-slate-800 mb-2 flex items-center justify-center flex-wrap gap-x-3'>
                        Find the best flights faster
                    </h1>
                    <p className='text-3xl md:text-4xl font-serif italic text-slate-600 font-light mb-12'>
                        Travel smarter
                    </p>
                 </main>
        </div>
    )
}