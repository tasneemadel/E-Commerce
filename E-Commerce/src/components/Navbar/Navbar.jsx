import { NavLink, useNavigate } from "react-router-dom";
import img from "../../assets/images/freshcart-logo.svg";
import { useContext } from "react";
import { userContext } from "../../context/userContext";

export default function Navbar() {
  let navigate = useNavigate();
  let { isLogin, setLogin } = useContext(userContext);

  function LogOut() {
    localStorage.removeItem("userToken");
    setLogin(null);
    navigate("/login");
  }

  return (
    <nav className="navbar navbar-expand-lg bg-white py-3 shadow-sm sticky-top">
      <div className="container">
        <NavLink to="/" className="navbar-brand">
          <img src={img} width="150" alt="FreshCart logo" />
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          {isLogin && (
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-3">
              <li className="nav-item">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `nav-link fw-medium ${isActive ? "text-success fw-bold" : "text-dark"}`
                  }
                >
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/products"
                  className={({ isActive }) =>
                    `nav-link fw-medium ${isActive ? "text-success fw-bold" : "text-dark"}`
                  }
                >
                  Products
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/brands"
                  className={({ isActive }) =>
                    `nav-link fw-medium ${isActive ? "text-success fw-bold" : "text-dark"}`
                  }
                >
                  Brands
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/cart"
                  className={({ isActive }) =>
                    `nav-link fw-medium ${isActive ? "text-success fw-bold" : "text-dark"}`
                  }
                >
                  Cart
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/wishlist"
                  className={({ isActive }) =>
                    `nav-link fw-medium ${isActive ? "text-success fw-bold" : "text-dark"}`
                  }
                >
                  Wishlist
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/allorders"
                  className={({ isActive }) =>
                    `nav-link fw-medium ${isActive ? "text-success fw-bold" : "text-dark"}`
                  }
                >
                  My Orders
                </NavLink>
              </li>
            </ul>
          )}

          <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-3 mt-3 mt-lg-0">
            <div className="d-flex align-items-center gap-3">
              <i className="fab fa-facebook text-secondary"></i>
              <i className="fab fa-youtube text-secondary"></i>
              <i className="fab fa-instagram text-secondary"></i>
            </div>

            <ul className="navbar-nav align-items-lg-center gap-lg-2">
              {!isLogin ? (
                <>
                  <li className="nav-item">
                    <NavLink
                      to="/register"
                      className={({ isActive }) =>
                        `nav-link fw-medium ${isActive ? "text-success fw-bold" : "text-dark"}`
                      }
                    >
                      Register
                    </NavLink>
                  </li>

                  <li className="nav-item">
                    <NavLink
                      to="/login"
                      className={({ isActive }) =>
                        `nav-link fw-medium ${isActive ? "text-success fw-bold" : "text-dark"}`
                      }
                    >
                      Login
                    </NavLink>
                  </li>
                </>
              ) : (
                <li className="nav-item">
                  <button
                    className="btn btn-outline-danger btn-sm px-4"
                    onClick={LogOut}
                  >
                    Logout
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
