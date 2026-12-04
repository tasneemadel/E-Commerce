import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { cartContext } from "../../context/CartContext";
import Loader from "../Loader/Loader";
import toast from "react-hot-toast";

export default function Home() {
  let { addProductToCart } = useContext(cartContext);

  let [products, setProducts] = useState([]);
  let [categories, setCategories] = useState([]);
  let [isLoading, setLoading] = useState(true);

  let categorySlides = [];

  for (let i = 0; i < categories.length; i += 4) {
    categorySlides.push(categories.slice(i, i + 4));
  }

  async function getHomeData() {
    try {
      let productsResponse = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/products",
      );

      let categoriesResponse = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/categories",
      );

      setProducts(productsResponse.data.data.slice(0, 8));
      setCategories(categoriesResponse.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function addProduct(productId) {
    try {
      let response = await addProductToCart(productId);

      if (response.data.status === "success") {
        toast.success(response.data.message);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  }

  useEffect(() => {
    getHomeData();
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="bg-light">
      {/* Hero Section */}

      <section className="container py-4">
        <div
          id="homeSlider"
          className="carousel slide position-relative"
          data-bs-ride="carousel"
        >
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#homeSlider"
              data-bs-slide-to="0"
              className="active"
            ></button>

            <button
              type="button"
              data-bs-target="#homeSlider"
              data-bs-slide-to="1"
            ></button>

            <button
              type="button"
              data-bs-target="#homeSlider"
              data-bs-slide-to="2"
            ></button>
          </div>

          <div className="carousel-inner rounded-4 overflow-hidden">
            {/* Slide 1 */}

            <div className="carousel-item active">
              <div className="row align-items-center bg-success text-white p-4 p-md-5">
                <div className="col-md-6 py-4">
                  <span className="badge bg-white text-success mb-3">
                    FreshCart
                  </span>

                  <h1 className="fw-bold display-5">Fresh Food, Fresh Life!</h1>

                  <p className="fs-5">
                    Discover fresh products and amazing deals.
                  </p>

                  <Link
                    to="/products"
                    className="btn btn-light text-success fw-bold px-4"
                  >
                    Shop Now
                  </Link>
                </div>

                <div className="col-md-6">
                  <img
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
                    className="d-block w-100 rounded-3"
                    style={{ height: "300px", objectFit: "cover" }}
                    alt="Fresh vegetables"
                  />
                </div>
              </div>
            </div>

            {/* Slide 2 */}

            <div className="carousel-item">
              <div className="row align-items-center bg-light p-4 p-md-5">
                <div className="col-md-6 py-4">
                  <h1 className="fw-bold display-5 text-dark">
                    Healthy Choices!
                  </h1>

                  <p className="fs-5 text-secondary">
                    Everything you need for a healthy lifestyle.
                  </p>

                  <Link to="/products" className="btn btn-success px-4">
                    Explore Products
                  </Link>
                </div>

                <div className="col-md-6">
                  <img
                    src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900"
                    className="d-block w-100 rounded-3"
                    style={{ height: "300px", objectFit: "cover" }}
                    alt="Healthy food"
                  />
                </div>
              </div>
            </div>

            {/* Slide 3 */}

            <div className="carousel-item">
              <div className="row align-items-center bg-success text-white p-4 p-md-5">
                <div className="col-md-6 py-4">
                  <h1 className="fw-bold display-5">Special Offers!</h1>

                  <p className="fs-5">
                    Find your favorite products at great prices.
                  </p>

                  <Link
                    to="/products"
                    className="btn btn-light text-success px-4"
                  >
                    Start Shopping
                  </Link>
                </div>

                <div className="col-md-6">
                  <img
                    src="https://images.unsplash.com/photo-1543168256-418811576931?w=900"
                    className="d-block w-100 rounded-3"
                    style={{ height: "300px", objectFit: "cover" }}
                    alt="Shopping products"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Hero Slider Arrows */}

          <button
            type="button"
            data-bs-target="#homeSlider"
            data-bs-slide="prev"
            className="btn btn-light rounded-circle shadow-sm position-absolute top-50 start-0 translate-middle-y d-flex align-items-center justify-content-center"
            style={{
              width: "36px",
              height: "36px",
              zIndex: 5,
            }}
          >
            <i className="fas fa-chevron-left text-success"></i>
          </button>

          <button
            type="button"
            data-bs-target="#homeSlider"
            data-bs-slide="next"
            className="btn btn-light rounded-circle shadow-sm position-absolute top-50 end-0 translate-middle-y d-flex align-items-center justify-content-center"
            style={{
              width: "36px",
              height: "36px",
              zIndex: 5,
            }}
          >
            <i className="fas fa-chevron-right text-success"></i>
          </button>
        </div>
      </section>

      {/* Categories */}

      <section className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold text-dark mb-0">Shop By Category</h3>
        </div>

        <div className="position-relative px-5">
          <div id="categorySlider" className="carousel slide">
            <div className="carousel-inner">
              {categorySlides.map((slide, index) => (
                <div
                  className={`carousel-item ${index === 0 ? "active" : ""}`}
                  key={index}
                >
                  <div className="row g-3">
                    {slide.map((category) => (
                      <div className="col-6 col-md-3" key={category._id}>
                        <div className="card border-0 shadow-sm h-100 text-center p-3">
                          <img
                            src={category.image}
                            alt={category.name}
                            className="mx-auto mb-3"
                            style={{
                              width: "100%",
                              height: "130px",
                              objectFit: "contain",
                            }}
                          />

                          <h6 className="fw-bold text-dark mb-0">
                            {category.name}
                          </h6>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {categorySlides.length > 1 && (
            <>
              {/* Previous Button */}

              <button
                type="button"
                data-bs-target="#categorySlider"
                data-bs-slide="prev"
                className="btn btn-light rounded-circle shadow-sm position-absolute top-50 start-0 translate-middle-y d-flex align-items-center justify-content-center"
                style={{
                  width: "36px",
                  height: "36px",
                  zIndex: 5,
                }}
              >
                <i className="fas fa-chevron-left text-success"></i>
              </button>

              {/* Next Button */}

              <button
                type="button"
                data-bs-target="#categorySlider"
                data-bs-slide="next"
                className="btn btn-light rounded-circle shadow-sm position-absolute top-50 end-0 translate-middle-y d-flex align-items-center justify-content-center"
                style={{
                  width: "36px",
                  height: "36px",
                  zIndex: 5,
                }}
              >
                <i className="fas fa-chevron-right text-success"></i>
              </button>
            </>
          )}
        </div>
      </section>

      {/* Popular Products */}

      <section className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3 className="fw-bold text-dark mb-1">Popular Products</h3>

            <p className="text-secondary mb-0">
              Our most popular products for you
            </p>
          </div>

          <Link
            to="/products"
            className="text-success text-decoration-none fw-semibold"
          >
            View All
          </Link>
        </div>

        <div className="row g-4">
          {products.map((productInfo) => (
            <div className="col-6 col-md-4 col-lg-3" key={productInfo._id}>
              <div className="card h-100 border-0 shadow-sm">
                <Link
                  to={`/productDetails/${productInfo._id}`}
                  className="text-decoration-none text-dark"
                >
                  <div className="position-relative">
                    <img
                      src={productInfo.imageCover}
                      alt={productInfo.title}
                      className="card-img-top p-3"
                      style={{
                        height: "200px",
                        objectFit: "contain",
                      }}
                    />

                    <span className="badge bg-success position-absolute top-0 start-0 m-3">
                      Popular
                    </span>
                  </div>

                  <div className="card-body d-flex flex-column">
                    <p className="text-success small mb-2">
                      {productInfo.category?.name}
                    </p>

                    <h6 className="fw-bold">
                      {productInfo.title.split(" ").slice(0, 3).join(" ")}
                    </h6>

                    <div className="d-flex justify-content-between align-items-center mt-auto pt-3">
                      <span className="fw-bold">{productInfo.price} EGP</span>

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
          ))}
        </div>
      </section>
    </div>
  );
}
