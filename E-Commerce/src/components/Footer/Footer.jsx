export default function Footer() {
  return (
    <footer className="mt-0 text-white" style={{ backgroundColor: "#1c2331" }}>
      {" "}
      <div className="container py-4">
        <div className="row g-4">
          {/* About */}
          <div className="col-md-4">
            <h5 className="fw-bold text-success mb-3">FreshCart</h5>
            <p className="text-white-50 small">
              Your one-stop shop for fresh products and everyday essentials.
              Quality products at the best prices.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4">
            <h6 className="fw-bold mb-3">Quick Links</h6>

            <p className="mb-2">
              <a href="/" className="text-white-50 text-decoration-none small">
                Home
              </a>
            </p>

            <p className="mb-2">
              <a
                href="/brands"
                className="text-white-50 text-decoration-none small"
              >
                Brands
              </a>
            </p>

            <p className="mb-2">
              <a
                href="/cart"
                className="text-white-50 text-decoration-none small"
              >
                Shopping Cart
              </a>
            </p>
          </div>

          {/* Contact */}
          <div className="col-md-4">
            <h6 className="fw-bold mb-3">Contact Us</h6>

            <p className="text-white-50 small mb-2">
              <i className="fas fa-envelope me-2 text-success"></i>
              support@freshcart.com
            </p>

            <p className="text-white-50 small mb-3">
              <i className="fas fa-phone me-2 text-success"></i>
              +20 100 000 0000
            </p>

            <div className="d-flex gap-3">
              <a href="#!" className="text-white">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#!" className="text-white">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#!" className="text-white">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="text-center py-3 border-top border-secondary">
        <small className="text-white-50">
          © 2026 FreshCart. All rights reserved.
        </small>
      </div>
    </footer>
  );
}
