import { useEffect, useState } from "react";
import './App.css'
import AddProduct from './components/AddProduct'
import Product from './components/Product'
import Navbar from './components/Navbar'

function App() {

  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("products");
    setProducts(data ? JSON.parse(data) : []);
  }, [])

  return (
    <>
      <Navbar />
      <Product products={products} setProducts={setProducts} />
      <AddProduct products={products} setProducts={setProducts} />
    </>
  )
}

export default App
