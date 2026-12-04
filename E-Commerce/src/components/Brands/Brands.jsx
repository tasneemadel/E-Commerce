import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Brands.css";

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getBrands() {
    try {
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/brands",
      );

      setBrands(data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getBrands();
  }, []);

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold text-success">Our Brands</h2>
        <p className="text-muted">Explore Our Favorite Brands</p>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <i className="fa-solid fa-spinner fa-spin fa-2x text-success"></i>
        </div>
      ) : (
        <div className="row g-4">
          {brands.map((brand) => (
            <div className="col-6 col-md-4 col-lg-3" key={brand._id}>
              <div className="card brand-card h-100 text-center shadow-sm border-0">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="card-img-top p-3"
                  style={{
                    height: "180px",
                    objectFit: "contain",
                  }}
                />
                <div className="card-body">
                  <h5 className="card-title fw-bold">{brand.name}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
