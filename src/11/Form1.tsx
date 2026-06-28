import { useState, type ChangeEvent, type InputEventHandler} from 'react'
import { RiLoader5Fill } from "react-icons/ri"


export default function Form1(){

    const [nom, setNom] = useState("")
    const [prenom, setPrenom] = useState("")
    const [email, setEmail] = useState("")
    const [objet, setObjet] = useState("")
    const [message, setMessage] = useState("")
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState("");
    

    function handleNom(event: ChangeEvent<HTMLInputElement>){
        setNom(event.target.value)
        
    }

    function handlePrenom(event: ChangeEvent<HTMLInputElement>){
        setPrenom(event.target.value)
    }

    function handleEmail(event: ChangeEvent<HTMLInputElement>){
        setEmail(event.target.value)
    }

    function handleObjet(event: ChangeEvent<HTMLInputElement>){
        setObjet(event.target.value)
    }

    function handleMessage(event: ChangeEvent<HTMLTextAreaElement>){
        setMessage(event.target.value)
    }

    function gererLoader(){
        setSubmitting(!submitting)
    }

    function EnvoyerFormulaire(event){
          event.preventDefault()

            if(nom.length < 11 ){
                setError(' nom invalide')
                
            } else if(!nom.includes("")){
                setError(" Nom incorrect")
            
            }else {
                setNom("")
                setError("")
                
            }

            if(prenom.length < 10 ){
                setError(' prenom invalide')
                
            } else if(!prenom.includes("")){
                setError(" Prenom incorrect")
            
            }else {
                setPrenom("")
                setError("")
                
            }

            if(email.length < 5 ){
                setError(' email invalide')
                
            } else if(!email.includes("@")){
                setError(" Format email incorrect")
            
            }else {
                setEmail("")
                setError("")
                
            }

            if(objet.length == 0){
                setError('  ')
                
            } else if(!objet.includes("")){
                setError(" incorrect")
            
            }else {
                setObjet("")
                setError("")
                
            }

            if(message.length < 200 ){
                setError('Le message ne doit pas depasser 200 carractere')
                
            } else if(!message.includes("   ")){
                setError(" ")
            
            }else {
                setMessage("")
                setError("")
                
            }

            
    }

    

    return(
        <div className="flex flex-col items-center place-content-center mt-4 style={backgroundImageSyle}">
            <div className="text-3xl text-blue-400 font-bold mt-4 ">
                    Contacter nous
                </div>
            <form action=" " onSubmit={EnvoyerFormulaire}>
                
                <div className="grid grid-cols-2 mt-4 gap-6">

                    <div className=" px-3 py-2 rounded-xl font-meduim flex flex-col gap-2">
                        <label>
                          Nom
                       </label>
                       <input type="text" value={nom} onChange={handleNom} className="border border-gray-300 bg-blue-300 rounded-xl"/>

                    </div>

                    <div className=" px-3 py-2 rounded-xl font-meduim flex flex-col gap-2">
                        <label>
                            Prenom
                       </label>
                       <input type="text" value={prenom} onChange={handlePrenom} className="border border-gray-300 bg-blue-300 rounded-xl"/>
                  </div>
                </div>
                
                <div className="px-3 py-2 rounded-xl font-meduim flex flex-col gap-2">
                    <label>
                        Email
                    </label>
                    <input type="text"  value={email} onChange={handleEmail} className="border border-gray-300 bg-blue-300 rounded-xl"/>
                </div>
                <div className="px-3 py-2 rounded-xl font-meduim flex flex-col gap-2">
                    <label>
                        Objet
                    </label>
                    <input type="text" value={objet} onChange={handleObjet} className="border border-gray-300 bg-blue-300 rounded-xl"/>
                </div>
                <div className="px-3 py-2 rounded-xl font-meduim flex flex-col gap-">
                    <label>
                        Message
                    </label>
                    <textarea  value={message} onChange={handleMessage} className="border border-gray-300 bg-blue-300 rounded-xl h-30"> </textarea>
                </div>
                <div className="mt-4 flex flex-col items-center place-content-center ">
                    <button type="submit" onClick={gererLoader} className="borded borded-gray-300 bg-yellow-300 rounded-xl px-3 px-2">
                        {submitting? <RiLoader5Fill className='animate-spin' size={12}/> : "Envoyer"} 
                        
                    </button>
                </div>
            </form>

             {error && (
                    <div className=" mt-5 text-red-400  py-10 px-20">
                        {error}
                </div>
                 )}
        </div>
    )
}