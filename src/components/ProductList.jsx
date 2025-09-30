import React from 'react'
import ProductCard from './ProductCard'

export default function ProductList({ products, favorites, onToggleFavorite }){
  if (!products || products.length === 0) {
    return <p role="status" aria-live="polite">Aucun produit ne correspond à votre recherche.</p>
  }
  return (
    <section className="grid" aria-label="Liste des produits">
      {products.map(p => (
        <ProductCard
          key={p.id}
          product={p}
          isFavorite={favorites.has(p.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  )
}
