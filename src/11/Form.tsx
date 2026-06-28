import { useState, type ChangeEvent } from "react"
import { RiLoader5Fill } from "react-icons/ri";

export default function Form(){

    const [email, setEmail] = useState("")
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false)
    const [sujet, setSujet] = useState("")
    const [message, setMessage] = useState("")

        function handleEmail(event: ChangeEvent<HTMLInputElement>){
            setEmail(event.target.value)
        }

        function gererLoader(){
            setSubmitting(!submitting)
        }


        function EnvoyerFormulaire(event){
            event.preventDefault()

            if(email.length < 5 ){
                setError('Email invalide')
                
            } else if(!email.includes("@")){
                setError("Format email incorrect")
            
            }else {
                setEmail("")
                setError("")
                
            }

            if(sujet.length >20){
                setError('Le sujet ne doit pas depasser 20 carracteres')
            } else if(sujet.length ==0){
                setError("le sujet ne peut pas etre valide")
            } else {
                setSujet("")
                setError("")
            }

            if(message.length >200){
                setError('Le message ne doit pas depasser 200 carracteres')
            } else if(message.length ==0){
                setError("can't be empty")
            } else {
                setMessage("")
                setError("")
            }


        }

        function handleSujet(event: ChangeEvent<HTMLInputElement>){
            setSujet(event.target.value)
        }

        function handleMessage(event: ChangeEvent<HTMLTextAreaElement>){
            setMessage(event.target.value)
        }
            

    return(
        <div className="flex flex-col items-center place-content-center mt-10">
            <form action="" onSubmit={EnvoyerFormulaire}>
                <div className="flex flex-col gap-1">
                    <label>
                        E-mail 
                        <span className="text-red-500">*</span>
                    </label>
                    <input type="email" value={email} onChange={handleEmail} placeholder="Entrer votre email" className="border border-black px-5 py-5"/>
                
                </div>
                <div className="flex flex-col gap-1">
                    <label>
                        Sujet 
                        <span className="text-red-500">*</span>
                    </label>
                    <input type="text" value={sujet} required onChange={handleSujet} placeholder="sujet de votre message" className="border border-black px-5 py-5"/>
                
                </div>
                <div className="flex flex-col gap-1">
                    <label>
                        Message
                        <span className="text-red-500">*</span>
                    </label>
                    <textarea placeholder="Votre message" value={message} onChange={handleMessage} className="border border-black px-5 py-5"></textarea>
                
                </div>
                <div className="flex  gap-4"> 
                      <button type="submit" onClick={ gererLoader }className="bg-black rounded-xl text-[10px] px-4 py-4 mt-3 text-white">
                         {submitting ? <RiLoader5Fill className="animate-spin" size={12}/> : "Envoyer"} 
                      </button>
                      <button className=" border border-black rounded-xl px-4 py-4 mt-3 ">
                         Effacer 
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