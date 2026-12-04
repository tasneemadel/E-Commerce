import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useContext, useEffect, useRef, useState } from "react";
import { cartContext } from "../../context/CartContext";
import OrderSummary from "../OrderSummary/OrderSummary";
import "./Checkout.css";

export default function Checkout() {
  let { getProductToCart, createCashOrder, createOnlineSession } =
    useContext(cartContext);

  let [cartData, setCartData] = useState(null);
  let [apiError, setError] = useState("");
  let [isLoading, setLoading] = useState(false);
  let paymentMethod = useRef("cash");

  let navigate = useNavigate();

  // load cart
  useEffect(() => {
    getProductToCart().then((response) => {
      if (response.data?.status === "success") {
        setCartData({
          cartId: response.data.cartId,
          products: response.data.data.products,
          total: response.data.data.totalCartPrice,
        });
      } else {
        setCartData({ cartId: null, products: [], total: 0 });
      }
    });
  }, []);

  async function handleCheckout(shippingAddress) {
    console.log("checkout", shippingAddress);
    setError("");
    setLoading(true);

    let response;

    if (paymentMethod.current === "online") {
      response = await createOnlineSession(cartData.cartId, shippingAddress);
    } else {
      response = await createCashOrder(cartData.cartId, shippingAddress);
    }

    setLoading(false);

    if (response.response) {
      console.log("error: ", response.response.data.message);
      setError(response.response.data.message || "Something went wrong");
      return;
    }

    if (paymentMethod.current === "online") {
      window.location.href = response.data.session.url;
    } else if (response.data.status === "success") {
      navigate("/allorders");
    }
  }

  // validation
  let validationSchema = Yup.object({
    details: Yup.string()
      .required("address details are required")
      .min(5, "min length is 5")
      .max(100, "max length is 100"),
    phone: Yup.string()
      .required("phone is required")
      .matches(/^01[1250][0-9]{8}$/, "phone is not valid"),
    city: Yup.string()
      .required("city is required")
      .min(3, "min length is 3")
      .max(30, "max length is 30"),
  });

  let formik = useFormik({
    initialValues: {
      details: "",
      phone: "",
      city: "",
    },
    validationSchema: validationSchema,
    onSubmit: handleCheckout,
  });

  if (cartData === null) {
    return (
      <div className="checkout-loading text-center py-5">
        <div className="spinner-border text-success mb-3"></div>
        <p className="text-muted mb-0">Loading checkout...</p>
      </div>
    );
  }

  if (!cartData.cartId || cartData.products.length === 0) {
    return (
      <div className="container py-5">
        <div className="checkout-empty text-center p-5">
          <i className="fa-solid fa-cart-shopping mb-3"></i>
          <h4 className="fw-bold">Your cart is empty</h4>
          <p className="text-muted mb-0">
            Add some products before proceeding to checkout.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="checkout-section py-5">
      <div className="container">
        <div className="checkout-header mb-4">
          <span className="checkout-label text-muted">ORDER & PAYMENT</span>
          <h2 className="fw-bold mt-2 mb-2 text-success">Checkout</h2>
          <p className="text-muted mb-0">
            Complete your shipping details to place your order.
          </p>
        </div>

        <div className="row g-4 align-items-start">
          <div className="col-12 col-lg-7">
            <div className="checkout-card">
              <div className="checkout-card-header">
                <div className="checkout-icon">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Shipping Information</h5>
                  <p className="text-muted small mb-0">
                    Where should we deliver your order?
                  </p>
                </div>
              </div>

              {apiError ? (
                <div className="checkout-error mb-4">
                  <i className="fa-solid fa-circle-exclamation me-2"></i>
                  {apiError}
                </div>
              ) : null}

              <form onSubmit={formik.handleSubmit}>
                <div className="mb-4">
                  <label htmlFor="details" className="checkout-label-field">
                    Address Details
                  </label>
                  <div className="checkout-input-wrapper">
                    <i className="fa-solid fa-house"></i>
                    <input
                      type="text"
                      className={`form-control checkout-input ${
                        formik.touched.details && formik.errors.details
                          ? "is-invalid"
                          : ""
                      }`}
                      name="details"
                      value={formik.values.details}
                      id="details"
                      placeholder="Enter your full address"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  </div>
                  {formik.touched.details && formik.errors.details ? (
                    <div className="checkout-validation">
                      {formik.errors.details}
                    </div>
                  ) : null}
                </div>

                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label htmlFor="phone" className="checkout-label-field">
                      Phone Number
                    </label>
                    <div className="checkout-input-wrapper">
                      <i className="fa-solid fa-phone"></i>
                      <input
                        type="tel"
                        className={`form-control checkout-input ${
                          formik.touched.phone && formik.errors.phone
                            ? "is-invalid"
                            : ""
                        }`}
                        name="phone"
                        value={formik.values.phone}
                        id="phone"
                        placeholder="01xxxxxxxxx"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                    </div>
                    {formik.touched.phone && formik.errors.phone ? (
                      <div className="checkout-validation">
                        {formik.errors.phone}
                      </div>
                    ) : null}
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="city" className="checkout-label-field">
                      City
                    </label>
                    <div className="checkout-input-wrapper">
                      <i className="fa-solid fa-city"></i>
                      <input
                        type="text"
                        className={`form-control checkout-input ${
                          formik.touched.city && formik.errors.city
                            ? "is-invalid"
                            : ""
                        }`}
                        name="city"
                        value={formik.values.city}
                        id="city"
                        placeholder="Enter your city"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                    </div>
                    {formik.touched.city && formik.errors.city ? (
                      <div className="checkout-validation">
                        {formik.errors.city}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="checkout-payment mt-4">
                  <h6 className="fw-bold mb-3">Choose Payment Method</h6>

                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <button
                        className="payment-option w-100"
                        type="submit"
                        disabled={isLoading}
                        onClick={() => (paymentMethod.current = "cash")}
                      >
                        <i className="fa-solid fa-money-bill-wave"></i>
                        <span>
                          <strong>Cash on Delivery</strong>
                          <small>Pay when you receive</small>
                        </span>
                        <i className="fa-solid fa-arrow-right ms-auto payment-arrow"></i>
                      </button>
                    </div>

                    <div className="col-12 col-md-6">
                      <button
                        className="payment-option online-option w-100"
                        type="submit"
                        disabled={isLoading}
                        onClick={() => (paymentMethod.current = "online")}
                      >
                        <i className="fa-regular fa-credit-card"></i>
                        <span>
                          <strong>Pay Online</strong>
                          <small>Secure online payment</small>
                        </span>
                        <i className="fa-solid fa-arrow-right ms-auto payment-arrow"></i>
                      </button>
                    </div>
                  </div>

                  {isLoading ? (
                    <div className="text-center mt-3 text-success small">
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Processing your order...
                    </div>
                  ) : null}
                </div>
              </form>
            </div>
          </div>

          <div className="col-12 col-lg-5">
            <div className="checkout-summary">
              <OrderSummary
                products={cartData.products}
                total={cartData.total}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
