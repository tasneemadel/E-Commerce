import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { cartContext } from "../../context/cartContext";
import "./Cart.css";

export default function Cart() {
  let [cartProduct, setCartProduct] = useState(null);

  let { getProductToCart, deleteProductFromCart, updateProductQuantity  } =
    useContext(cartContext);

  async function getProduct() {
    await getProductToCart().then((response) => {
      if (response.data.status === "success") {
        setCartProduct(response.data.data);
      }
    });
  }

  useEffect(() => {
    getProduct();
  }, []);

  async function deleteProduct(id) {
    let response = await deleteProductFromCart(id);
    setCartProduct(response.data.data);
  }

  async function updateQuantity(id, count) {
    if (count < 1) return;

    try {
      let response = await updateProductQuantity(id, count);

      if (response.data.status === "success") {
        setCartProduct(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="container py-5 cart-page">
      {/* Page Header */}
      <div className="mb-5">
        <h2 className="fw-bold text-success">Shopping Cart</h2>
        <p className="text-muted mb-0">
          Review your selected products before checkout
        </p>
      </div>

      {cartProduct === null ? (
        /* Loading */
        <div className="text-center py-5">
          <div className="spinner-border text-success mb-3"></div>
          <p className="text-muted">Loading your cart...</p>
        </div>
      ) : cartProduct.products.length === 0 ? (
        /* Empty Cart */
        <div className="empty-cart text-center py-5 px-3">
          <div className="empty-cart-icon mb-4">
            <i className="fa-solid fa-cart-shopping"></i>
          </div>

          <h3 className="fw-bold mb-3">Your Cart is Empty!</h3>

          <p className="text-muted mb-4">
            You haven't added any products to your cart yet. Start exploring and
            find something you love!
          </p>

          <Link to="/products" className="btn btn-success px-4 py-2">
            <i className="fa-solid fa-arrow-left me-2"></i>
            Continue Shopping
          </Link>
        </div>
      ) : (
        /* Cart Products */
        <div className="row g-4">
          {/* Products Section */}
          <div className="col-lg-8">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold mb-0">Cart Items</h5>

              <span className="badge bg-success-subtle text-success px-3 py-2">
                {cartProduct.products.length} Items
              </span>
            </div>

            {cartProduct?.products?.map((item) => (
              <div
                className="card cart-item-card mb-3 border-0 shadow-sm"
                key={item._id}
              >
                <div className="card-body p-3">
                  <div className="row align-items-center g-3">
                    {/* Product Image */}
                    <div className="col-4 col-md-3">
                      <img
                        src={item.product.imageCover}
                        alt={item.product.title}
                        className="cart-product-image img-fluid"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="col-8 col-md-9">
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <h6 className="fw-bold mb-2">{item.product.title}</h6>

                          <p className="text-muted small mb-2">
                            {item.product.category.name}
                          </p>

                          <h6 className="text-success fw-bold mb-0">
                            {item.price} EGP
                          </h6>
                        </div>

                        <button
                          onClick={() => deleteProduct(item.product._id)}
                          className="btn btn-light text-danger"
                        >
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </div>

                      {/* Quantity */}
                      <div className="d-flex justify-content-between align-items-center mt-3">
                        <div className="btn-group border rounded">
                          <button
                            className="btn btn-light"
                            onClick={() =>
                              updateQuantity(item.product._id, item.count - 1)
                            }
                            disabled={item.count === 1}
                          >
                            -
                          </button>

                          <button className="btn btn-light fw-bold">
                            {item.count}
                          </button>

                          <button
                            className="btn btn-light"
                            onClick={() =>
                              updateQuantity(item.product._id, item.count + 1)
                            }
                          >
                            +
                          </button>
                        </div>

                        <span className="fw-bold">
                          {item.price * item.count} EGP
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm summary-card">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-4">Order Summary</h5>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Items</span>
                  <span>{cartProduct.products.length}</span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Subtotal</span>

                  <span className="fw-bold">
                    {cartProduct.totalCartPrice} EGP
                  </span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Shipping</span>
                  <span className="text-success">Free</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-4">
                  <h6 className="fw-bold">Total</h6>

                  <h5 className="fw-bold text-success">
                    {cartProduct.totalCartPrice} EGP
                  </h5>
                </div>

                <Link
                  to="/checkout"
                  className="btn btn-success w-100 py-2 fw-bold"
                >
                  Proceed to Checkout
                  <i className="fa-solid fa-arrow-right ms-2"></i>
                </Link>

                <p className="text-muted text-center small mt-3 mb-0">
                  <i className="fa-solid fa-lock me-1"></i>
                  Secure Checkout
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
