import React from 'react'

export default function Cards() {
  return (
    <div>
         <section id="products" className="products">
        <h2>Our Best Sellers</h2>
        <div className="product-grid">
          <div className="card">
            <img src="https://tse2.mm.bing.net/th/id/OIP.vI4huJVQgujztA5WchzZYgHaHa?pid=Api&P=0&h=220" alt="Lipstick" />
            <h3>Matte Lipstick</h3>
            <p>$19.99</p>
          </div>

          <div className="card">
            <img src="https://tse2.mm.bing.net/th/id/OIP.s_SBaLq0lz7GpAtJPVRqzAHaHt?pid=Api&P=0&h=220" alt="Foundation" />
            <h3>Silk Foundation</h3>
            <p>$29.99</p>
          </div>

          <div className="card">
            <img src="https://tse4.mm.bing.net/th/id/OIP.UXPzLlmK88lfqwXPqxrpBwHaHa?pid=Api&P=0&h=220" alt="Eyeshadow" />
            <h3>Glow Eyeshadow</h3>
            <p>$24.99</p>
          </div>
        </div>
      </section>
    </div>
  )
}