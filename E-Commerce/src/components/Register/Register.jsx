import { useFormik } from "formik";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useContext, useState } from "react";
import { userContext } from "../../context/userContext";
import "./Register.css"

export default function Register() {
  let { isLogin, setLogin } = useContext(userContext);

  let [apiError, setError] = useState("");

  let navigate = useNavigate();

  async function handleRegister(formData) {
    console.log("register", formData);

    await axios
      .post("https://ecommerce.routemisr.com/api/v1/auth/signup", formData)
      .then((response) => {
        console.log("response:", response);
        if (response.data.message == "success") {
          localStorage.setItem("userToken", response.data.token);
          setLogin(response.data.token);
          navigate("/login");
        }
      })
      .catch((error) => {
        console.log("error: ", error.response.data.message);
        setError(error.response.data.message);
      });
  }

  // validation
  let validationSchema = Yup.object({
    name: Yup.string()
      .required("name is required")
      .min(3, "min length is 3")
      .max(10, "max length is 10"),
    email: Yup.string()
      .required("email is required")
      .email("enter valid email"),
    phone: Yup.string()
      .required("phone is required")
      .matches(/^01[1250][0-9]{8}$/, "phone is not valid"),
    password: Yup.string()
      .required("password is required")
      .matches(/^[A-Z][a-z0-9]{6,8}$/, "password is not valid"),
    rePassword: Yup.string()
      .required("confirm password is required")
      .oneOf([Yup.ref("password")]),
  });

  let formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    validationSchema: validationSchema,
    onSubmit: handleRegister,
  });

  return (
    <section className="login-section py-5">
      <div className="container">
        <div className="row justify-content-center align-items-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
            <div className="login-card card border-0 shadow">
              <div className="card-body p-4 p-md-5">
                <div className="text-center mb-4">
                  <div className="login-icon mb-3">
                    <i className="fas fa-user-plus"></i>
                  </div>

                  <h2 className="fw-bold login-title">Create Account</h2>
                  <p className="text-muted mb-0">
                    Join us and start shopping today
                  </p>
                </div>

                {apiError && (
                  <div className="alert alert-danger text-center py-2">
                    {apiError}!
                  </div>
                )}

                <form onSubmit={formik.handleSubmit}>
                  <div className="row g-3">
                    <div className="col-12">
                      <label htmlFor="name" className="form-label fw-semibold">
                        Full Name
                      </label>
                      <input
                        type="text"
                        className={`form-control login-input ${
                          formik.touched.name && formik.errors.name
                            ? "is-invalid"
                            : ""
                        }`}
                        name="name"
                        value={formik.values.name}
                        id="name"
                        placeholder="Enter your name"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.name && formik.errors.name && (
                        <div className="text-danger small mt-2">
                          {formik.errors.name}
                        </div>
                      )}
                    </div>

                    <div className="col-12">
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

                    <div className="col-md-6">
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
                        placeholder="Password"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.password && formik.errors.password && (
                        <div className="text-danger small mt-2">
                          {formik.errors.password}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label
                        htmlFor="rePassword"
                        className="form-label fw-semibold"
                      >
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        className={`form-control login-input ${
                          formik.touched.rePassword && formik.errors.rePassword
                            ? "is-invalid"
                            : ""
                        }`}
                        name="rePassword"
                        value={formik.values.rePassword}
                        id="rePassword"
                        placeholder="Confirm password"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.rePassword &&
                        formik.errors.rePassword && (
                          <div className="text-danger small mt-2">
                            {formik.errors.rePassword}
                          </div>
                        )}
                    </div>

                    <div className="col-12">
                      <label htmlFor="phone" className="form-label fw-semibold">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        className={`form-control login-input ${
                          formik.touched.phone && formik.errors.phone
                            ? "is-invalid"
                            : ""
                        }`}
                        name="phone"
                        value={formik.values.phone}
                        id="phone"
                        placeholder="Enter your phone number"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.phone && formik.errors.phone && (
                        <div className="text-danger small mt-2">
                          {formik.errors.phone}
                        </div>
                      )}
                    </div>

                    <div className="col-12 mt-4">
                      <button
                        className="btn btn-success w-100 login-btn py-2 fw-semibold"
                        type="submit"
                      >
                        Create Account
                        <i className="fas fa-arrow-right ms-2"></i>
                      </button>
                    </div>
                  </div>
                </form>

                <div className="text-center mt-4">
                  <p className="text-muted mb-0">
                    Already have an account?
                    <span
                      className="text-success fw-bold ms-1"
                      role="button"
                      onClick={() => navigate("/login")}
                    >
                      Login Now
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
