import { useState } from 'react'
import './App.css'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import Home from './component/layout/Home'
import Products from './component/pages/Products'
import About from './component/pages/About'
import Contact from './component/pages/Contact'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const handleShopNow = () => {
    setCurrentPage('products')
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onShopNow={handleShopNow} />
      case 'products':
        return <Products />
      case 'about':
        return <About />
      case 'contact':
        return <Contact />
      default:
        return <Home onShopNow={handleShopNow} />
    }
  }

  return (
    <>
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
      {renderPage()}
      <Footer />
    </>
  )
}

export default App
