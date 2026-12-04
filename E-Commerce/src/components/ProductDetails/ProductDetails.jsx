import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Loader from "../Loader/Loader";
import { cartContext } from "../../context/cartContext";
import toast from "react-hot-toast";

export default function ProductDetails() {
  let { addProductToCart } = useContext(cartContext);

  async function addProduct(productId) {
    let response = await addProductToCart(productId);
    console.log(response);
    if (response.data.status == "success") {
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message);
    }
  }

  let { id } = useParams();

  const [details, setDetails] = useState(null);

  async function getProductDetails() {
    await axios
      .get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
      .then((response) => {
        console.log(response.data.data);
        setDetails(response.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    getProductDetails();
  }, []);

  return (
    <div className="container py-5">
      {details ? (
        <div className="row align-items-center g-5">
          <div className="col-md-5">
            <div className="bg-white rounded-4 shadow-sm p-3">
              <img
                src={details?.imageCover}
                alt={details?.title}
                className="w-100"
                style={{ height: "400px", objectFit: "contain" }}
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="col-md-7">
            <span className="badge bg-success mb-3 p-2">
              {details?.category.name}
            </span>

            <h2 className="fw-bold mb-3">{details?.title}</h2>

            <p className="text-muted lh-lg mb-4">{details?.description}</p>

            <div className="d-flex align-items-center gap-2 mb-4">
              <span className="text-warning">
                <i className="fas fa-star"></i>
              </span>
              <span className="fw-semibold">{details?.ratingsAverage}</span>
              <span className="text-muted small">
                ({details?.ratingsQuantity} Reviews)
              </span>
            </div>

            <hr />

            <div className="d-flex justify-content-between align-items-center my-4">
              <h4 className="fw-bold text-success mb-0">
                {details?.price} EGP
              </h4>

              <span className="text-muted small">
                <i className="fas fa-box me-2"></i>
                {details?.quantity} Available
              </span>
            </div>

            <button
              onClick={() => {
                addProduct(details?._id);
              }}
              className="btn btn-success w-100 py-3 fw-semibold rounded-3"
            >
              <i className="fas fa-cart-plus me-2"></i>
              Add To Cart
            </button>
          </div>
        </div>
      ) : (
        <Loader></Loader>
      )}
    </div>
  );
}
