import "./OrderSummary.css";
export default function OrderSummary({ products = [], total = 0 }) {
  return (
    <div className="order-summary-card">
      <div className="order-summary-header">
        <div className="summary-icon">
          <i className="fa-solid fa-receipt"></i>
        </div>
        <div>
          <h5 className="fw-bold mb-1">Order Summary</h5>
          <p className="text-muted small mb-0">Review your order details</p>
        </div>
      </div>

      <div className="summary-products">
        {products.map((item) => (
          <div key={item._id} className="summary-product">
            <div className="summary-product-info">
              <h6>{item.product.title.split(" ").slice(0, 3).join(" ")}</h6>
              <span>Qty: {item.count}</span>
            </div>

            <span className="summary-product-price">
              {item.price * item.count} EGP
            </span>
          </div>
        ))}
      </div>

      <div className="summary-calculation">
        <div className="d-flex justify-content-between mb-3">
          <span className="text-muted">Subtotal</span>
          <span className="fw-semibold">{total} EGP</span>
        </div>

        <div className="d-flex justify-content-between mb-3">
          <span className="text-muted">Shipping</span>
          <span className="text-success fw-semibold">Free</span>
        </div>

        <div className="summary-total">
          <span>Total</span>
          <strong>{total} EGP</strong>
        </div>
      </div>

      <div className="summary-secure">
        <i className="fa-solid fa-shield-halved"></i>
        <span>Safe and secure checkout</span>
      </div>
    </div>
  );
}
