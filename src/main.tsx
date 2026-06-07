import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import image from './../public/profil.webp'
//import Map from './03/Map'
//import App from './App.tsx'
//import Gallery from  './01/App'
//import App1 from './02/App1'
//import Gallery from './02/profile'
//import MusicList from './03/App'
//import ProductList from './03/produit'
//import ProductList from  './03/produit'
import PaysListe  from './03/pays'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <Map /> */}
    <PaysListe />

  </StrictMode>,
)
