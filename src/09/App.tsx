import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { FiUser } from "react-icons/fi";
import { FiUsers } from "react-icons/fi";
import profile  from '../../public/profil.webp'

export default function App(){
    const [selectedOption, setSelectedOption] = useState('solo');

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        jobTitle: '',
        email: '',
        phone: '',
        countryCode: 'US',
        employeeSize: 'solo'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev)  => ({ ...prev, [name]: value}) );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Donnees soumise :', formData);
    };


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
                            <option key={index}>{}m</option>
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