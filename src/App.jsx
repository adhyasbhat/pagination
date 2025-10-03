import { useEffect, useState } from 'react'
import {ProductCard} from './components/ProductCard'
import {Pagination}from "./components/Pagination"
import './App.css'


function App() {

  const [product, setProduct] = useState([])
  const [currentPage,setCurrentPage] = useState(0)

  const pageSize = 10
  const fetchData = async () => {
    console.log("api call")
    const data = await fetch('https://dummyjson.com/products').then(res => res.json())
    console.log(data.products, "data")
    setProduct(data.products)
  }
  function handleChange(n){
    console.log(n,"number")
    setCurrentPage(n)
  }
  const totalProducts = product.length
  const productperPage = Math.ceil(totalProducts/pageSize)
  const start = pageSize * currentPage
  const end = start + pageSize
  useEffect(() => {
    console.log("use effect here")
    fetchData()
  }, [])
  return (
    <>
      <h1>Product Cards</h1>
      
      <div className='cards'>
        {!product.length ? <>NO Data</> : product.slice(start,end).map((p) => <ProductCard key={p.id} image={p.thumbnail} title={p.title} />)}
      </div>
   <Pagination currentPage={currentPage} productperPage={productperPage}/>
    </>
  )
}

export default App

