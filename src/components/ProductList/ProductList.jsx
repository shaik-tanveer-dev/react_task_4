import "./ProductList.css";
import axios from "axios";

function ProductList({ products, getProducts }) {

  const deleteProduct = async(id)=>{
    await axios.delete(
      `http://localhost:8000/products/${id}`
    );

    getProducts();
  };

  return (
    <div className="row mt-4">

      {
        products.map((item)=>(
          <div
            className="col"
            key={item.id}
          >

            <div className="card product-card">

              <img
                src={item.image}
                alt=""
                className="card-img-top"
              />

              <div className="card-body text-center">

                <h6>{item.name}</h6>

                <p>₹{item.price}</p>

                <button
                  className="btn btn-outline-danger"
                  onClick={()=>deleteProduct(item.id)}
                >
                  Delete
                </button>

              </div>

            </div>

          </div>
        ))
      }

    </div>
  );
}

export default ProductList;