import React from 'react'


export default function SearchBar({ value, onChange }){
return (

// Champ de recherche accessible :
//  - Le label est masqué visuellement mais lu par les lecteurs d’écran.
//  - Le placeholder rappelle que la recherche est insensible à la casse.

<label htmlFor="search" style={{display:'contents'}}>
<span className="sr-only">Rechercher par nom</span>
<input
  id="search"
  type="text"
  className="input"
  placeholder="Rechercher un produit (insensible à la casse)…"
  value={value}
  onChange={e => onChange(e.target.value)}
  aria-label="Rechercher par nom"
/>


</label>
)
}

