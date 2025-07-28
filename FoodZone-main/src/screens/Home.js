import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Card from "../components/Card";
import 'bootstrap/dist/js/bootstrap.bundle.min';

export default function Home() {
  const [foodCat, setFoodCat] = useState([]);
  const [foodItems, setFoodItems] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/foodData", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      setFoodItems(data[0] || []);
      setFoodCat(data[1] || []);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
      <Navbar />

      {/* Hero Section with Search */}
      <div className="bg-dark text-white py-5" style={{ 
        background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1350&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '400px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container text-center">
          <h1 className="display-4 mb-4 fw-bold">Discover Culinary Delights</h1>
          <p className="lead mb-5">Find your favorite meals delivered fast</p>
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div className="input-group input-group-lg shadow">
                <input
                  type="text"
                  className="form-control border-0 py-3"
                  placeholder="What are you craving today?"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button className="btn btn-success px-4" type="button">
                  <i className="bi bi-search"></i> Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-5">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-grow text-success" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 fs-5">Preparing your food journey...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger text-center mt-3">{error}</div>
        ) : (
          <>
            {foodCat.length > 0 ? (
              foodCat.map((category) => {
                const filteredItems = foodItems.filter(
                  (item) =>
                    item.CategoryName === category.CategoryName &&
                    item.name.toLowerCase().includes(search.toLowerCase())
                );

                return (
                  filteredItems.length > 0 && (
                    <div key={category._id} className="mb-5">
                      <div className="d-flex align-items-center mb-4">
                        <div className="bg-success p-2 rounded me-3"></div>
                        <h2 className="m-0 text-dark">{category.CategoryName}</h2>
                      </div>
                      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
                        {filteredItems.map((item) => (
                          <div key={item._id} className="col">
                            <Card item={item} options={item.options?.[0] || {}} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                );
              })
            ) : (
              <div className="alert alert-info text-center mt-3">No food categories available at the moment</div>
            )}
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}