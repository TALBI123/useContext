import React from 'react'
import Card from './Card'

export default function Products() {
  const honeyProducts = [
    { id: 1, name: "Miel de Fleurs", price: 25.99, image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 2, name: "Miel de Lavande", price: 29.99, image: "https://images.unsplash.com/photo-1558642084-fd07fae5282b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 3, name: "Miel de Montagne", price: 32.99, image: "https://images.unsplash.com/photo-1471943311424-646960669fbc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 4, name: "Miel d'Acacia", price: 27.99, image: "https://images.unsplash.com/photo-1592869674187-58d40b95c30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-amber-800 mb-8 text-center">Notre Collection de Miels</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {honeyProducts.map((product) => (
          <Card 
            key={product.id}
            image={product.image}
            title={product.name}
            price={product.price}
          />
        ))}
      </div>
    </div>
  )
}
