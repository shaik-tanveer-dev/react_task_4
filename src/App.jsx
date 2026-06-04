import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

import Navbar from "./components/Navbar/Navbar";
import ProductForm from "./components/ProductForm/ProductForm";
import ProductList from "./components/ProductList/ProductList";

import "./App.css";

function App() {

  const [products,setProducts] = useState([]);
  const [search,setSearch] = useState("");

  const getProducts = async()=>{

    const res = await axios.get(
      "http://localhost:8000/products"
    );

    setProducts(res.data);
  };

  useEffect(()=>{
    getProducts();
  },[]);

  const filteredProducts = products.filter((item)=>
    item.name.toLowerCase()
    .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <input
          type="text"
          className="form-control mb-4"
          placeholder="Search product by name..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

        <ProductForm
          getProducts={getProducts}
        />

        <h5 className="mt-4">
          All Products ({filteredProducts.length})
        </h5>

        <ProductList
          products={filteredProducts}
          getProducts={getProducts}
        />

      </div>
    </>
  );
}

export default App;