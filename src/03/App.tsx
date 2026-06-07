

export interface MusicProps {
    titre: string;
    artiste: string;
    duree: string;
}


 function Music(props: MusicProps) {

    const {titre, artiste, duree} = props


    return(

        <div>
             <h1>Titre: {titre}</h1>
             <p>
                Artiste : {artiste}
             </p>

             <span>Duree: {duree}</span>
        </div>
    )
}




export default function MusicList(){

    const musics = [
        {
            titre: "Shape of you", 
            artiste: "Ed Sheeran", 
            duree: "3:53"
        },
        {
            titre: "Blinding Lights", 
            artiste: "The Weeknd", 
            duree: "3:20"
        },
        {
            titre: "Dance Monkey", 
            artiste: "Tones and I", 
            duree: "3:29"
        },
        {
            titre: "Dance Monkey", 
            artiste: "Tones and I", 
            duree: "3:29"
        },

    ]

    return(
        <section>
            <h1>Liste de Musiques</h1>
            { musics.map(function(music, index){
                return <Music key={index} titre={music.titre} artiste={music.artiste} duree={music.duree} />
            })}
        </section>
    );
}