import { useState } from "react";
import profile from "../../public/profil.webp";

interface ProfileProps {
    couleurAppliquee: string;
}

function Profile({ couleurAppliquee }: ProfileProps){
    let filtreCSS = "none";
    if (couleurAppliquee == "red") filtreCSS = "hue-rotate(0deg) saturate(5) sepia(1)";
    if (couleurAppliquee == "blue") filtreCSS = "hue-rotate(220deg) saturate(5) sepia(0.5)"
    if (couleurAppliquee == "green") filtreCSS = "hue-rotate(100deg) saturate(5) sepia(0.8)"

    return(
        <img 
        src={profile}
        alt="Profile picture"
        style={{
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            margin: "5px",
            filter: filtreCSS, 
            transition: "filter 0.3s ease"
        }}
        />
    );
    interface ButtonProps {
        auClic: () => void;
    }

    function Button ({auClic }: ButtonProps) {
        return (
            <button style={{ padding: "8px 16px", cursor: "pointer"}}>
                Click me
            </button>
        );
    }

}

export interface CarProps {
  id: number
  taches: string
  status: string
  action: string
}


export function CarTable(props: CarProps) {
  
    const { id, taches, status, action } = props;
    return (
        <div style={{ flex: 1}}>
            <h2 style={{ marginTop: 0 }}>Suivides Taches</h2>
            <table style={{
                width: "100%",
                borderCollapse: "collapse",
                boxShadow: "0 2px 5px rgba(0, 0,0,0.1)",
                fontSize: "16px"
            }}>
                <thead>
                    <tr style={{ backgroundColor: "#f2f2f2", textAlign: "left"}}>
                        <th style={{ padding: "12px", border: "1px solid #ddd"}}>ID</th>
                        <th style={{ padding: "12px", border: "1px solid #ddd"}}>Taches</th>
                        <th style={{ padding: "12px", border: "1px solid #ddd"}}>Status</th>
                        <th style={{ padding: "12px", border: "1px solid #ddd"}}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style={{ padding: "12px", border: "1px solid #ddd"}}>{id}</td>
                        <td style={{ padding: "12px", border: "1px solid #ddd"}}>{taches}</td>
                        <td style={{ padding: "12px", border: "1px solid #ddd"}}>
                            <span style={{
                                backgroundColor: "#fff3cd",
                                color: "#856404",
                                padding: "4px 8px",
                                borderRadius: "4px",
                                fontSize: "14px"
                            }}>
                                {status}
                            </span>
                        </td>
                        <td style={{ padding: "12px", border: "1px solid #ddd"}}>{action}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )


 
};
  

export default function Gallery() {

    const [couleur, setCouleur] = useState('black');
    const gererChangement = (event: any) => {
        setCouleur(event.target.value);


    };

    const maTache = {
        id:1,
        taches: "Faire le projet React",
        status: "En cours",
        action: "Modifier le code"
    };

    return (

        <div style={{ padding: '20px', fontFamily: 'sana-serif'}}>

            <div style={{  backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "5px", marginBottom: '20px 0'}}>
                <h3 style={{ marginTop: 0 }}>Selecteur de couleur pour les images </h3>

            <select onChange={gererChangement} style={{ padding: "5px", fontSize: "16px"}}>
                <option value="black">Noir</option>
                <option value="red">Rouge</option>
                <option value="bleue">Bleu</option>
                <option value="green">Vert</option>
            </select>
            </div>
            <div style={{ display: "flex", gap: "40px", alignItems: "flex-start", flexWrap: "wrap"}}>
                <div style={{ minWidth: "340px" }}>
                    <h1 style={{ marginTop: 0 }}>Ingenieur</h1>
                    <div style={{ display: "flex", gap: "10px", marginBottom: "15px"}}>
< Profile couleurAppliquee={couleur}/>
                < Profile couleurAppliquee={couleur}/>
                < Profile couleurAppliquee={couleur}/>
                    </div>
                </div>
                
            </div>
            <button/>
            
           
            <hr style={{ margin: "30px 0" }}/>
            <CarTable
            id={maTache.id}
           taches ={maTache.taches}
        status ={maTache.status}
        action ={maTache.action}
            />
            
        </div>
    );
}