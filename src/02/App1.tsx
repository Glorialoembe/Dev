function Bouton (){
    return(
        <button> Open </button>

    )
}

export default function App1(props) {
    return(
        <div>
            <h1> Bonjour {props.nom}</h1>
            <p>Bienvenue chez LuceShop</p>
            <Bouton />  
        </div>
    )
}
