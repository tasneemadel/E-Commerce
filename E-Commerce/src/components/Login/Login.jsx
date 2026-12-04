import { useFormik } from "formik";
import './Login.css'
import axios from "axios";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useContext, useState } from "react";
import { userContext } from "../../context/userContext";
export default function Login() {
  let { isLogin, setLogin } = useContext(userContext);
  let [apiError, setError] = useState("");
  let navigate = useNavigate();
  async function handleLogin(formData) {
    console.log("Login", formData);

    await axios
      .post("https://ecommerce.routemisr.com/api/v1/auth/signin", formData)
      .then((response) => {
        console.log("response:", response);
        if (response.data.message == "success") {
          localStorage.setItem("userToken", response.data.token);
          setLogin(response.data.token);
          navigate("/");
        }
      })
      .catch((error) => {
        console.log("error: ", error.response.data.message);
        setError(error.response.data.message);
      });
  }
  // validation
  let validationSchema = Yup.object({
    email: Yup.string()
      .required("email is required")
      .email("enter valid email"),

    password: Yup.string()
      .required("password is required")
      .matches(/^[A-Z][a-z0-9]{6,8}$/, "password is not valid"),
  });

  let formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validationSchema,
    onSubmit: handleLogin,
  });

  return (
    <section className="login-section py-5">
      <div className="container">
        <div className="row justify-content-center align-items-center">
          <div className="col-12 col-sm-10 col-md-7 col-lg-5 col-xl-4">
            <div className="login-card card border-0 shadow">
              <div className="card-body p-4 p-md-5">
                <div className="text-center mb-4">
                  <div className="login-icon mb-3">
                    <i className="fas fa-user"></i>
                  </div>

                  <h2 className="fw-bold login-title">Welcome Back!</h2>
                  <p className="text-muted mb-0">
                    Login to continue shopping with us
                  </p>
                </div>

                {apiError && (
                  <div className="alert alert-danger text-center py-2">
                    {apiError}!
                  </div>
                )}

                <form onSubmit={formik.handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-semibold">
                      Email Address
                    </label>

                    <input
                      type="email"
                      className={`form-control login-input ${
                        formik.touched.email && formik.errors.email
                          ? "is-invalid"
                          : ""
                      }`}
                      name="email"
                      value={formik.values.email}
                      id="email"
                      placeholder="Enter your email"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />

                    {formik.touched.email && formik.errors.email && (
                      <div className="text-danger small mt-2">
                        {formik.errors.email}
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="password"
                      className="form-label fw-semibold"
                    >
                      Password
                    </label>

                    <input
                      type="password"
                      className={`form-control login-input ${
                        formik.touched.password && formik.errors.password
                          ? "is-invalid"
                          : ""
                      }`}
                      name="password"
                      value={formik.values.password}
                      id="password"
                      placeholder="Enter your password"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />

                    {formik.touched.password && formik.errors.password && (
                      <div className="text-danger small mt-2">
                        {formik.errors.password}
                      </div>
                    )}
                  </div>

                  <button
                    className="btn btn-success w-100 login-btn py-2 fw-semibold"
                    type="submit"
                  >
                    Login
                    <i className="fas fa-arrow-right ms-2"></i>
                  </button>
                </form>

                <div className="text-center mt-4">
                  <p className="text-muted mb-0">
                    Don't have an account?
                    <span
                      className="text-success fw-bold ms-1"
                      role="button"
                      onClick={() => navigate("/register")}
                    >
                      Register Now
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
