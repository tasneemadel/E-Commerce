import { useEffect, useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

export default function AllOrders() {
  let [orders, setOrders] = useState([]);
  let [isLoading, setLoading] = useState(true);

  useEffect(() => {
    let { id } = jwtDecode(localStorage.getItem("userToken"));

    axios
      .get(`https://ecommerce.routemisr.com/api/v1/orders/user/${id}`)
      .then((response) => setOrders(response.data))
      .catch((error) => console.log("error: ", error))
      .finally(() => setLoading(false));
  }, []);

  if (isLoading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-success mb-3"></div>
        <p className="text-muted">Loading your orders...</p>
      </div>
    );
  }

  return (
    <section className="bg-light py-5 min-vh-100">
      <div className="container">
        <div className="mb-5">
          <span className="text-muted fw-bold small">YOUR ACCOUNT</span>
          <h2 className="text-success fw-bold mb-4">My Orders</h2>{" "}
          <p className="text-muted mb-0">
            Here you can find all your purchased products.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-4 shadow-sm text-center py-5">
            <i className="fa-solid fa-box-open text-success fs-1 mb-3"></i>
            <h5 className="fw-bold">No orders yet</h5>
            <p className="text-muted mb-0">
              Your purchased products will appear here.
            </p>
          </div>
        ) : (
          orders.map((order) => (
            <div
              key={order._id}
              className="card border-0 shadow-sm rounded-4 mb-4"
            >
              <div className="card-body p-3 p-md-4">
                {/* Order Header */}
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 border-bottom pb-3 mb-4">
                  <div>
                    <span className="text-muted small">ORDER NUMBER</span>
                    <h6 className="fw-bold mt-1 mb-0">
                      #{order._id.slice(-8).toUpperCase()}
                    </h6>
                  </div>

                  <div className="text-md-end">
                    <span className="text-muted small">PAYMENT METHOD</span>
                    <h6 className="fw-semibold mt-1 mb-0">
                      <i className="fa-regular fa-credit-card text-success me-2"></i>
                      {order.paymentMethodType === "cash"
                        ? "Cash on Delivery"
                        : "Online Payment"}
                    </h6>
                  </div>
                </div>

                {/* Products */}
                <h6 className="fw-bold mb-3">
                  Order Items ({order.cartItems.length})
                </h6>

                <div className="d-flex flex-column gap-3">
                  {order.cartItems.map((item, index) => {
                    let product = item.product;

                    return (
                      <div
                        key={product?._id || index}
                        className="row align-items-center g-3 border-bottom pb-3"
                      >
                        {/* Product Image */}
                        <div className="col-4 col-md-2">
                          <img
                            src={product?.imageCover}
                            alt={product?.title}
                            className="img-fluid rounded-3"
                            style={{
                              height: "110px",
                              width: "100%",
                              objectFit: "contain",
                            }}
                          />
                        </div>

                        {/* Product Info */}
                        <div className="col-8 col-md-6">
                          <h6 className="fw-bold mb-2">
                            {product?.title || "Product"}
                          </h6>

                          <p className="text-muted small mb-2">
                            Price: {item.price} EGP
                          </p>

                          <span className="badge bg-light text-dark border">
                            Quantity: {item.count}
                          </span>
                        </div>

                        {/* Subtotal */}
                        <div className="col-12 col-md-4 text-md-end">
                          <span className="text-muted small">Subtotal</span>
                          <h6 className="fw-bold text-success mb-0 mt-1">
                            {item.price * item.count} EGP
                          </h6>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Order Footer */}
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 pt-3">
                  <div>
                    <span className="text-muted small">Total Order Price</span>
                    <h4 className="fw-bold text-success mb-0 mt-1">
                      {order.totalOrderPrice} EGP
                    </h4>
                  </div>

                  <div className="text-md-end">
                    <span className="text-muted small">Total Products</span>
                    <h6 className="fw-semibold mb-0 mt-1">
                      {order.cartItems.reduce(
                        (total, item) => total + item.count,
                        0,
                      )}{" "}
                      Items
                    </h6>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
