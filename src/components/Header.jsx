import React from 'react'


export default function Header({ favCount, total }){
return (
<header className="header" role="banner">
<div className="brand" aria-label="Mini catalogue">
<div className="brand__logo" aria-hidden="true" />
<div className="brand__title">Mini Catalogue Filtré</div>
</div>
<div className="kpis" role="status" aria-live="polite">
<div className="kpi"><strong>{favCount}</strong> favori{favCount>1?'s':''}</div>
<div className="kpi">{total} produits</div>
</div>
</header>
)
}