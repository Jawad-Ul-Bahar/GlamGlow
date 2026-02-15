import React from 'react'
import Cards from '../Cards'
import Hero from '../Hero'

export default function Home({ onShopNow }) {
  return (
    <>
      <Hero onShopNow={onShopNow} />
      <Cards />
    </>
  )
}
