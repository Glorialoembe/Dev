import profile  from '../../public/profil.webp'

function Profile (){
    return(
        <img 
        src={profile}
        alt="Profile picture"
        />
    )
}

function Bouton (){
    return(
        <button> Click moi</button>

    )
}
export default function Gallery(){
    return(
        <div>
            <h1>Ingenieur </h1>
            <Profile />
            <Profile />
            <Profile />
            <Bouton />
        </div>

    )


}
        
 
