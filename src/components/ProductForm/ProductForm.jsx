import "./ProductForm.css";
import { useState } from "react";
import axios from "axios";

function ProductForm({ getProducts }) {

  const [name,setName] = useState("");
  const [image,setImage] = useState("");
  const [price,setPrice] = useState("");

  const addProduct = async (e) => {
  e.preventDefault();

  const newProduct = {
    name,
    image,
    price,
  };

  try {
    const response = await axios.post(
      "http://localhost:8000/products",
      newProduct
    );

    console.log("Product Added:", response.data);

    getProducts();

    setName("");
    setImage("");
    setPrice("");
  } catch (error) {
    console.error("Error:", error);
  }
};

  return (
    <div className="card p-4">

      <h5 className="mb-3">
        Add New Product
      </h5>

      <form onSubmit={addProduct}>

        <div className="row">

          <div className="col">
            <label>Product Name</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e)=>setName(e.target.value)}
            />
          </div>

          <div className="col">
            <label>Image URL</label>
            <input
              type="text"
              className="form-control"
              value={image}
              onChange={(e)=>setImage(e.target.value)}
            />
          </div>

          <div className="col">
            <label>Price</label>
            <input
              type="number"
              className="form-control"
              value={price}
              onChange={(e)=>setPrice(e.target.value)}
            />
          </div>

          <div className="col d-flex align-items-end">
            <button className="btn btn-primary w-100">
              Add Product
            </button>
          </div>

        </div>

      </form>

    </div>
  );
}

export default ProductForm;