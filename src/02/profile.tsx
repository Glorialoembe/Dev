
export interface  ProfileProps {
    nom: string;
    email: string;
    followers?: number;
    image: string;
}

export default function Gallery(props: ProfileProps) {

    const {nom, email, followers, image } = props

    return(
        <div>
            <h1> {nom} </h1>
            <img src={image} alt="Profile picture" />
            <p> {email} {followers} </p>
        </div>

    )


}
        
 
