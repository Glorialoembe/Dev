

export default function Map() {

    const chiffres = [1, 2, 3, 4, 5]

    const elements = chiffres.map(function(e, index){
            return e * 2
    })

    return(

        <div>
            <h1> Map </h1>
            <p> {elements} </p>
        </div>

    )
}