import { useState } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import ProductList from './components/ProductList'
import { products } from './data/products'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = products.filter((product) => {
    const term = searchTerm.toLowerCase()
    return (
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    )
  })

  return (
    <div className="app">
      <Header title="Product Catalog" />
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <ProductList products={filteredProducts} />
    </div>
  )
}

export default App
