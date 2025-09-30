import React, { useMemo, useState, useEffect } from 'react'
import { products } from './data.js'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import Filters from './components/Filters.jsx'
import ProductList from './components/ProductList.jsx'



// On initialise les favoris à partir du localStorage.
// Utiliser un Set permet d’éviter les doublons et d’avoir un accès plus rapide
// pour vérifier si un produit est favori.

const FAVORITES_KEY = 'mini-catalogue:favorites'

export default function App(){
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Toutes')
  const [sort, setSort] = useState('price-asc')
  const [favorites, setFavorites] = useState(() => {
    try{
      const raw = localStorage.getItem(FAVORITES_KEY)
      return raw ? new Set(JSON.parse(raw)) : new Set()
    }catch{ return new Set() }
  })

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(favorites)))
  }, [favorites])

  const categories = useMemo(() => {
    const set = new Set(['Toutes'])
    products.forEach(p => set.add(p.category))
    return Array.from(set)
  }, [])

//   // On calcule la liste des produits visibles en fonction :
// // - de la recherche (insensible à la casse),
// // - du filtre par catégorie,
// // - et du tri par prix.
// // useMemo évite de recalculer à chaque rendu si les critères n’ont pas changé.

  const visibleProducts = useMemo(() => {
    let list = [...products]
    const q = query.trim().toLowerCase()
    if(q){
      list = list.filter(p => p.name.toLowerCase().includes(q))
    }
    if(category !== 'Toutes'){
      list = list.filter(p => p.category === category)
    }
    list.sort((a,b) => sort === 'price-asc' ? a.price - b.price : b.price - a.price)
    return list
  }, [query, category, sort])

  const toggleFavorite = (id) => {
    setFavorites(prev => {
      const next = new Set(prev)
      if(next.has(id)) next.delete(id); else next.add(id)
      return next
    })
  }

  return (
    <div className="container">
      <Header favCount={favorites.size} total={products.length} />
      <div className="toolbar" role="region" aria-label="Barre d'outils">
        <SearchBar value={query} onChange={setQuery} />
        <Filters
          categories={categories}
          category={category}
          onCategoryChange={setCategory}
          sort={sort}
          onSortChange={setSort}
        />
      </div>

      <p className="results" aria-live="polite">
        {visibleProducts.length} résultat{visibleProducts.length>1?'s':''} affiché{visibleProducts.length>1?'s':''}
      </p>

      <ProductList
        products={visibleProducts}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />

    </div>
  )
}

