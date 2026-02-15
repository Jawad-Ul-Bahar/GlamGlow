import React from 'react'

export default function Navbar({ currentPage, onPageChange }) {
  const pages = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ]

  return (
    <div className='navbar'>
      <h1 onClick={() => onPageChange('home')} style={{ cursor: 'pointer' }}>
        GlamGlow Beauty
      </h1>
      <nav>
        {pages.map((page) => (
          <a
            key={page.id}
            className={currentPage === page.id ? 'active' : ''}
            onClick={() => onPageChange(page.id)}
            style={{ cursor: 'pointer' }}
          >
            {page.label}
          </a>
        ))}
      </nav>
    </div>
  )
}
