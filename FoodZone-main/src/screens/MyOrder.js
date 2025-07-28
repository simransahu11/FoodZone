import React, { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { FiClock, FiCalendar, FiPackage, FiDollarSign } from 'react-icons/fi';
import './MyOrder.css';

export default function MyOrder() {
  const [groupedOrders, setGroupedOrders] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  const fetchMyOrder = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("http://localhost:5000/api/myOrderData", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: localStorage.getItem('userEmail'),
        }),
      });

      const result = await res.json();
      const nestedData = result.order_data || [];

      const grouped = {};
      nestedData.forEach(orderGroup => {
        if (!Array.isArray(orderGroup)) return;

        let currentDate = null;
        orderGroup.forEach(item => {
          if (item.Order_date) {
            currentDate = item.Order_date;
            if (!grouped[currentDate]) grouped[currentDate] = [];
          } else if (currentDate) {
            grouped[currentDate].push(item);
          }
        });
      });

      setGroupedOrders(grouped);
    } catch (error) {
      console.error("Fetch order failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMyOrder();
  }, []);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="my-order-page" style={{ backgroundColor: '#f8f9fa' }}>
      <Navbar />
      
      <main className="container py-5">
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold mb-3" style={{ color: '#2c3e50' }}>Your Order History</h1>
          <p className="lead text-muted">All your delicious orders in one place</p>
        </div>

        {isLoading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Fetching your orders...</p>
          </div>
        ) : Object.keys(groupedOrders).length === 0 ? (
          <div className="empty-state text-center py-5">
            <div className="empty-icon mb-4">
              <FiPackage size={48} className="text-muted" />
            </div>
            <h4 className="mb-3" style={{ color: '#2c3e50' }}>No Orders Yet</h4>
            <p className="text-muted mb-4">Your order history will appear here once you place an order</p>
            <button className="btn btn-primary px-4">Browse Menu</button>
          </div>
        ) : (
          <div className="order-timeline">
            {Object.entries(groupedOrders)
              .reverse()
              .map(([date, items], index) => (
                <div key={index} className="order-group mb-5">
                  <div className="timeline-header d-flex align-items-center mb-4">
                    <div className="timeline-marker bg-primary rounded-circle me-3"></div>
                    <h3 className="m-0" style={{ color: '#2c3e50' }}>
                      <FiCalendar className="me-2" />
                      {formatDate(date)}
                    </h3>
                  </div>
                  
                  <div className="row g-4">
                    {items.map((item, idx) => (
                      <div key={idx} className="col-md-6 col-lg-4">
                        <div className="order-card card h-100 border-0 shadow-sm">
                          <div className="card-img-top-container">
                            <img 
                              src={item.img || 'https://via.placeholder.com/300x200?text=Food+Image'} 
                              alt={item.name}
                              className="card-img-top"
                              style={{ height: '180px', objectFit: 'cover' }}
                            />
                          </div>
                          <div className="card-body">
                            <h5 className="card-title fw-bold mb-3">{item.name}</h5>
                            
                            <div className="order-details mb-3">
                              <div className="d-flex align-items-center mb-2">
                                <FiClock className="me-2 text-muted" />
                                <span className="text-muted">Quantity: {item.qty}</span>
                              </div>
                              <div className="d-flex align-items-center mb-2">
                                <FiPackage className="me-2 text-muted" />
                                <span className="text-muted">Size: {item.size}</span>
                              </div>
                              <div className="d-flex align-items-center">
                                <FiDollarSign className="me-2 text-muted" />
                                <span className="text-success fw-bold">₹{item.price}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}