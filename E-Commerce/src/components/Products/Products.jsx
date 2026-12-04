import axios from "axios";
import { useContext, useEffect, useState } from "react";
import "./Products.css";
import Loader from "../Loader/Loader";
import { Link } from "react-router-dom";
import { cartContext } from "../../context/cartContext";
import toast from "react-hot-toast";

export default function Product() {
  let { addProductToCart, addProductToWishlist, getWishlist } =
    useContext(cartContext);

  async function addProduct(productId) {
    let response = await addProductToCart(productId);

    if (response.data.status === "success") {
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message);
    }
  }

  async function addToWishlist(productId) {
    let response = await addProductToWishlist(productId);

    if (response?.data?.status === "success") {
      setWishlistIds((prev) => [...prev, productId]);
      toast.success(response.data.message);
    } else {
      toast.error(response?.data?.message || "Something went wrong");
    }
  }

  async function getWishlistProducts() {
    let response = await getWishlist();

    if (response?.data?.status === "success") {
      let products = response.data.data;

      setWishlistIds(products.map((product) => product._id));
    }
  }

  let [products, setProducts] = useState([]);
  let [isLoading, setLoading] = useState(true);
  let [wishlistIds, setWishlistIds] = useState([]);

  async function getProducts() {
    await axios
      .get("https://ecommerce.routemisr.com/api/v1/products")
      .then((response) => {
        setLoading(false);
        setProducts(response.data.data);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }

  useEffect(() => {
    getProducts();
    getWishlistProducts();
  }, []);

  return (
    <div className="container py-5">
      {!isLoading ? (
        <div className="row g-4">
          {products.map((productInfo) => {
            return (
              <div className="col-md-4 col-lg-3" key={productInfo._id}>
                <div className="card h-100 border-0 shadow-sm product-card">
                  <div className="position-relative">
                    <Link
                      to={`/productDetails/${productInfo._id}`}
                      className="text-decoration-none text-dark"
                    >
                      <img
                        src={productInfo.imageCover}
                        alt={productInfo.title}
                        className="card-img-top p-3"
                        style={{ height: "250px", objectFit: "contain" }}
                      />
                    </Link>

                    <button
                      onClick={() => {
                        if (!wishlistIds.includes(productInfo._id)) {
                          addToWishlist(productInfo._id);
                        }
                      }}
                      className="wishlist-btn position-absolute top-0 end-0 m-3 border-0 bg-transparent"
                    >
                      <i
                        className={
                          wishlistIds.includes(productInfo._id)
                            ? "fas fa-heart text-danger"
                            : "far fa-heart text-secondary"
                        }
                      ></i>
                    </button>

                    <span className="badge bg-success position-absolute top-0 start-0 m-3">
                      New
                    </span>
                  </div>

                  <Link
                    to={`/productDetails/${productInfo._id}`}
                    className="text-decoration-none text-dark"
                  >
                    <div className="card-body d-flex flex-column">
                      <p className="text-success small mb-2">
                        {productInfo.category.name}
                      </p>

                      <h6 className="card-title fw-bold">
                        {productInfo.title.split(" ").slice(0, 3).join(" ")}
                      </h6>

                      <div className="d-flex justify-content-between align-items-center mt-auto pt-3">
                        <span className="fw-bold text-dark">
                          {productInfo.price} EGP
                        </span>

                        <span className="text-muted small">
                          {productInfo.ratingsAverage}
                          <i className="fas fa-star text-warning ms-1"></i>
                        </span>
                      </div>
                    </div>
                  </Link>

                  <div className="card-body pt-0">
                    <button
                      onClick={() => addProduct(productInfo._id)}
                      className="btn btn-success w-100"
                    >
                      <i className="fas fa-cart-plus me-2"></i>
                      Add To Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <Loader></Loader>
      )}
    </div>
  );
}
