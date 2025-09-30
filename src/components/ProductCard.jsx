import React from 'react'


export default function ProductCard({ product, isFavorite, onToggleFavorite }){
return (
<article className="card" aria-label={`${product.name}, ${product.category}, ${product.price} €`}>
<div className="thumb" aria-hidden="true">{product.name.charAt(0)}</div>
<div className="card__body">
<div className="row">
<h3 className="card__title">{product.name}</h3>

{/* // Bouton pour ajouter/retirer un produit des favoris.
// - aria-pressed et aria-label rendent le bouton accessible aux lecteurs d’écran.
// - On affiche une étoile jaune quand le produit est favori. */}

<button
className="btn btn--fav"
onClick={() => onToggleFavorite(product.id)}
aria-pressed={isFavorite}
aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
>
{isFavorite ? '★' : '☆'}

</button>
</div>
<div className="card__meta">
<span className="badge">{product.category}</span>
<span>{product.price} €</span>
{product.inStock ? (
<span className="badge badge--ok">En stock</span>
) : (
<span className="badge badge--ko">Rupture</span>
)}
</div>
</div>
</article>
)
}