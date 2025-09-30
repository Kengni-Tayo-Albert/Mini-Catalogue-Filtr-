import React from 'react'


export default function Filters({ categories, category, onCategoryChange, sort, onSortChange }){
return (
<>
<label htmlFor="category" style={{display:'contents'}}>
<span className="sr-only">Filtrer par catégorie</span>
<select
id="category"
className="select"
value={category}
onChange={e => onCategoryChange(e.target.value)}
aria-label="Filtrer par catégorie"
>
{categories.map(c => <option key={c} value={c}>{c}</option>)}
</select>
</label>


<label htmlFor="sort" style={{display:'contents'}}>
<span className="sr-only">Trier par prix</span>
<select
id="sort"
className="select"
value={sort}
onChange={e => onSortChange(e.target.value)}
aria-label="Trier par prix"
>
<option value="price-asc">Prix ↑ (moins cher)</option>
<option value="price-desc">Prix ↓ (plus cher)</option>
</select>
</label>
</>
)
}