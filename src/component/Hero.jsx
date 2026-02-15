import React from 'react'

export default function Hero({ onShopNow }) {
  const handleShopNow = () => {
    if (onShopNow) {
      onShopNow()
    }
  }

  return (
    <section className="hero">
      <h2>Unleash Your Inner Glow ✨</h2>
      <p>Premium makeup products for every skin tone.</p>
      <button onClick={handleShopNow}>Shop Now</button>
    </section>
  )
}
