import React, { useState}from "react";

const TpStagiaireNote = () => {
     const [stagiaire, setStagiaire] = useState({ nom: '', prenom:'', groupe:''});
    
    const [uneNote, setUneNote]= useState({ module:'', note: 0});
    const [listeNotes, setListeNotes] = useState([]);
    const [resultat, setResultat] = useState({ moyenne: 0, adminOuNon: ''});
    const groupes =  ['groupe1', 'groupe2', 'groupe3'];
    let totalNote = 0;
    const getValue = (event) => { setStagiaire({ ...stagiaire, [event.target.name]: event.target.value});};
    const getNote = (event) => {setUneNote({ ...uneNote, [event.target.name]: event.target.value});};
    const ajouter = () => { setListeNotes([...listeNotes, uneNote]);};
    const [modules, setModules] = useState(['Module1', 'Module2', 'Module3']);
        const Vmoyen = totalNote / (1+ listeNotes.length);
        const etat = Vmoyen >= 10 ? "Admin" : "Nom Admin";

        setListeNotes([...listeNotes, uneNote]);
        setResultat({
            moyenne: Vmoyen, 
            adminOuNon: etat
        });

         return ( 
    <div>
        <table>
            <tbody>
                <tr>
                    <td>Nom</td>
                    <td><input type="text"  name="nom"onChange={getValue}/></td>
                </tr>
                 <tr>
                    <td>Prenom</td>
                    <td><input type="text"  name="prenom"onChange={getValue}/></td>
                </tr>
                 <tr>
                    <td>Groupe</td>
                    <select name="groupe" onChange={getValue}> {groupes.map((g, index) => ( <option key={index}>{g}</option>))}</select>
                </tr>
                <tr>
                    <td>Module</td>
                    <td>
                        <select name="module" onChange={getNote}>{ modules.map((m, index) => (
                            <option key={index}>{m}</option>
                        ))}</select>
                    </td>
                </tr>
                 <tr>
                    <td>Note</td>
                    <td>
                        <input type="number" name="note" onChange={getNote} />
                    </td>
                </tr>
                 <tr>
                    <td></td>
                    <td></td>
                    <td><input type="button" value="Ajouter" onClick={ajouter} /></td>
                </tr>
            </tbody>
        </table>
        <div>
            Nom: {stagiaire.nom}<br/>
            Prenom: {stagiaire.prenom}<br/>
            Groupe: {stagiaire.groupe}<br/>
        </div>
        <div>
            <h3>Les notes</h3>
            <table>
                <thead>
                    <tr>
                        <th>Module</th>
                        <th>Note</th>
                    </tr>
                </thead>
                <tbody>
                    {listeNotes.map((n, index) => {
                        return (
                            <tr key={index}>
                            <td>{n.module}</td>
                            <td>{n.note}</td>
                        </tr>
                          )
                        })}
                        
                </tbody>
            </table>
        </div>
        <div>
            Moyenne:{resultat.moyenne}
            <b>{resultat.adminOuNon}</b>
        </div>
            
        
    </div>
        
    );
}

export default TpStagiaireNote;


   