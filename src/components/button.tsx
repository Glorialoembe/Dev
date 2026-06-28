


export default function Button(props){


    return(

         <button className="mt-2 bg-green-300 px-5 py-2 font-light text-md rounded-lg hover:bg-green-400 ">
             {props.label}
         </button>
    )
}