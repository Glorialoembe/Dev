import { useState } from "react";


export default function App(){
    const [count, setcount] = useState(0)
    const [couleur, setCouleur ] = useState ("rouge")
        const gestionClick = () => {
           setCouleur ("bleu") 
        }

        const changerCouleur = () => {
        setCouleur("bleu")
    }
        return (
            <>
            <div>
                <button onClick={ gestionClick}>click me</button>
                        <p>Bouton cliqué {count} fois</p>
            </div>

                <div>
                    <p>
                        Ma couleur préférée est {couleur}
                    </p>

                    <button onClick={changerCouleur}>Changer la couleur</button>
               </div>
            </>
        )
    
}
