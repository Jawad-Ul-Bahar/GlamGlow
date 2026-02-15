import React from 'react'

export default function Products() {
  const products = [
    {
      id: 1,
      name: 'Matte Lipstick',
      price: '$19.99',
      image: 'https://tse2.mm.bing.net/th/id/OIP.vI4huJVQgujztA5WchzZYgHaHa?pid=Api&P=0&h=220',
      description: 'Long-lasting matte finish in 15+ beautiful shades'
    },
    {
      id: 2,
      name: 'Silk Foundation',
      price: '$29.99',
      image: 'https://tse2.mm.bing.net/th/id/OIP.s_SBaLq0lz7GpAtJPVRqzAHaHt?pid=Api&P=0&h=220',
      description: 'Smooth, silky coverage for a natural, flawless complexion'
    },
    {
      id: 3,
      name: 'Glow Eyeshadow',
      price: '$24.99',
      image: 'https://tse4.mm.bing.net/th/id/OIP.UXPzLlmK88lfqwXPqxrpBwHaHa?pid=Api&P=0&h=220',
      description: 'Shimmer and shine with our highly pigmented eyeshadow palette'
    },
    {
      id: 4,
      name: 'Mascara Black',
      price: '$22.99',
      image: 'https://tse4.mm.bing.net/th/id/OIP.6Y2LaJQ-pZ7n-EjYbD8L6gHaHa?pid=Api&P=0&h=220',
      description: 'Volumizing mascara for bold, dramatic lashes'
    },
    {
      id: 5,
      name: 'Blush Palette',
      price: '$26.99',
      image: 'https://tse1.mm.bing.net/th/id/OIP.m3K5gzKHG-qZQN7B8dkjMwHaHa?pid=Api&P=0&h=220',
      description: 'Multi-shade blush palette with warm and cool tones'
    },
    {
      id: 6,
      name: 'Beauty Kit',
      price: '$44.99',
      image: 'https://tse3.mm.bing.net/th/id/OIP.6YFGY51_qOl_C8cVmJY3TQHaHa?pid=Api&P=0&h=220',
      description: 'Complete beginner-friendly beauty starter set'
    }
  ]

  return (
    <div>
      <section className="products">
        <h2>Our Collection</h2>
        <p style={{ marginBottom: '40px', fontSize: '16px', maxWidth: '600px', margin: '0 auto 40px', color: 'var(--text-light)' }}>
          Discover our curated collection of premium beauty products designed for every skin tone and style.
        </p>

        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.price}</p>
              <p style={{ fontSize: '13px', color: 'var(--text-light)', fontWeight: '400', marginTop: '10px' }}>
                {product.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
