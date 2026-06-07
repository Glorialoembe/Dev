export interface PaysProps{
    nom: string;
    capital: string;
    superficie: string;
    langue: string;
}
 function Pays(props: PaysProps){
const {nom, capital, superficie, langue}= props
    return(
         <div>
            <h1>{nom} </h1>
        <p>{capital}</p>
            <p>{superficie}</p>
            <p>{langue}</p>

         </div>
    )
 }

 export default function PaysListe(){
    const pays =[
        {
            nom:" Republic central African",
            capital: "Bangui",
            superficie: "67km2",
            langue: "Sango"

        },
        {
            nom:" Cameroon",
            capital: "Douala",
            superficie: "475442km2",
            langue: "Francais"

        },
        {
            nom:" Congo Brazzaville",
            capital: "Point Noire",
            superficie: "342000km2",
            langue: "Lingala"

        },
        {
            nom:" Gabon",
            capital: "Libre Ville",
            superficie: "267667km2",
            langue: "Francais"

        }
    ]
    return(
        <div>
            <h1> Liste des pays</h1>
            {pays.map (function(pays, index){
                return <Pays key={index} nom={pays.nom} capital={pays.capital} superficie={pays.superficie} langue={pays.langue} />
            })}
        </div>
    )
    
 }