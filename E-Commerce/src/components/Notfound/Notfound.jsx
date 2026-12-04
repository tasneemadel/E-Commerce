import img from "../../assets/images/error.svg";
import { Link } from "react-router-dom";

export default function Notfound() {
  return (
    <div className="container min-vh-100 d-flex flex-column justify-content-center align-items-center text-center py-5">
      <img
        src={img}
        alt="Page Not Found"
        className="img-fluid mb-4"
        style={{ maxWidth: "400px" }}
      />

      <h2 className="fw-bold text-success mb-3">Oops! Page Not Found</h2>

      <p className="text-muted mb-4">
        Sorry, the page you're looking for doesn't exist.
      </p>

      <Link to="/" className="btn btn-success px-4 py-2 rounded-3">
        <i className="fas fa-home me-2"></i>
        Back To Home
      </Link>
    </div>
  );
}
