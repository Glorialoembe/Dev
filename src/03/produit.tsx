
export interface ProductProps{
    nom : string;
    prix : number;
    description : string;
    date : string;
}
    function Product(props : ProductProps){
        const {nom, prix, description, date} = props
        return(
            <div>
                <h1>{nom}</h1>
                <p>{prix}</p>
                <p>{description}</p>
                <p>{date}</p>
            </div>
        )
    }

    export default function ProductList(){
           const products = [
            {
            nom : "samsumg",
           prix : 150000,
           description : "samsumg galaxy s23",
               date : " 2023-02-10"
           
           },
           {
            nom : "hawaii",
           prix : 170000,
           description : "hawaii resort",
               date : " 2025-04-15"
           
           },
           {
            nom : "iphone",
           prix : 200000,
           description : "iphone 14",
               date : " 2024-02-10"
           
           },
           {
            nom : "casque",
           prix : 24000,
           description : "casque audio",
               date : " 2013-04-15"
           
           }
        
           ]
           return(
            <div>
                <h1>liste des produits</h1>
                  {products.map(function(product, index){
                    return <Product key={index} nom={product.nom} prix={product.prix} description={product.description} date={product.date} />
                  })}
                
            </div>
           )
            
           

    }

