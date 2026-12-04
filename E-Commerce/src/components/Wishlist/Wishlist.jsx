import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { cartContext } from "../../context/cartContext";
import Loader from "../Loader/Loader";
import toast from "react-hot-toast";

export default function Wishlist() {
  let { getWishlist, removeProductFromWishlist, addProductToCart } =
    useContext(cartContext);

  let [wishlistProducts, setWishlistProducts] = useState([]);
  let [isLoading, setIsLoading] = useState(true);

  async function getWishlistProducts() {
    let response = await getWishlist();

    if (response?.data?.status === "success") {
      let products = response.data.data;

      setWishlistProducts(
        Array.isArray(products) ? products : products?.data || [],
      );
    } else {
      toast.error(response?.data?.message || "Something went wrong");
    }

    setIsLoading(false);
  }

  async function removeFromWishlist(productId) {
    let response = await removeProductFromWishlist(productId);

    if (response?.data?.status === "success") {
      toast.success("Product removed from wishlist");
      getWishlistProducts();
    } else {
      toast.error(response?.data?.message || "Something went wrong");
    }
  }

  async function addToCart(productId) {
    let response = await addProductToCart(productId);

    if (response?.data?.status === "success") {
      toast.success(response.data.message);
    } else {
      toast.error(response?.data?.message || "Something went wrong");
    }
  }

  useEffect(() => {
    getWishlistProducts();
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h2 className="fw-bold">My Wishlist</h2>
        <p className="text-muted">
          {wishlistProducts.length} Products in your wishlist
        </p>
      </div>

      {wishlistProducts.length > 0 ? (
        <div className="row g-4">
          {wishlistProducts.map((product) => (
            <div className="col-md-4 col-lg-3" key={product._id}>
              <div className="card h-100 border-0 shadow-sm product-card">
                <Link
                  to={`/productDetails/${product._id}`}
                  className="text-decoration-none text-dark"
                >
                  <img
                    src={product.imageCover}
                    alt={product.title}
                    className="card-img-top p-3"
                    style={{ height: "220px", objectFit: "contain" }}
                  />

                  <div className="card-body">
                    <p className="text-success small mb-2">
                      {product.category?.name}
                    </p>

                    <h6 className="fw-bold">
                      {product.title?.split(" ").slice(0, 3).join(" ")}
                    </h6>

                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="fw-bold">{product.price} EGP</span>

                      <span className="text-muted small">
                        {product.ratingsAverage}
                        <i className="fas fa-star text-warning ms-1"></i>
                      </span>
                    </div>
                  </div>
                </Link>

                <div className="card-body pt-0">
                  <button
                    onClick={() => addToCart(product._id)}
                    className="btn btn-success w-100 mb-2"
                  >
                    <i className="fas fa-cart-plus me-2"></i>
                    Add To Cart
                  </button>

                  <button
                    onClick={() => removeFromWishlist(product._id)}
                    className="btn btn-outline-danger w-100"
                  >
                    <i className="fas fa-trash-alt me-2"></i>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-5">
          <i
            className="far fa-heart text-muted mb-3"
            style={{ fontSize: "60px" }}
          ></i>
          <h4 className="fw-bold">Your Wishlist is Empty</h4>
          <p className="text-muted">
            You haven't added any products to your wishlist yet.
          </p>
          <Link to="/products" className="btn btn-success mt-2">
            Explore Products
          </Link>
        </div>
      )}
    </div>
  );
}
