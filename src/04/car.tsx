
export interface CarProps {
  id: number
  taches: string
  status: string
  action: string
}

export function Car(props: CarProps) {
  
    const { id, taches, status, action } = props


  return (
     <div>
        <h1>Liste des taches</h1>
      <p>
        <b>id:</b> {id}
      </p>
      <p>
        <b>taches:</b> {taches}
      </p>
      <p>
        <b>status:</b> {status}
      </p>
    </div>
  )
   
}
  
      


     

export default function Carlist() {
    const car = [
    {
      id: 1,
      taches: 'nettoyage',
      status: 'en cours',
      action: 'modifier'
    }
  ]
  return (
    <div>
      <h1>Liste des taches</h1>
      {car.map(function (car, index) {
        return (
          <Car
            key={index}
            id={car.id}
            taches={car.taches}
            status={car.status}
            action={car.action}
          />
        )
      })}
    </div>
  )
}
  

  
