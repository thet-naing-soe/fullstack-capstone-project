import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { urlConfig } from '../../config';
import './DetailsPage.css';

function DetailsPage() {
  const navigate = useNavigate();
  const { productId } = useParams();
  const [gift, setGift] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Task 1: Check authentication
    if (!sessionStorage.getItem('auth-token')) {
      navigate('/app/login');
      return;
    }
    // Task 2: Fetch gift details
    const fetchGift = async () => {
      try {
        const response = await fetch(`${urlConfig.backendUrl}/api/gifts/${productId}`);
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        setGift(await response.json());
      } catch (err) {
        setError(err.message);
      }
    };
    fetchGift();
    // Task 3: Scroll to top
    window.scrollTo(0, 0);
  }, [productId, navigate]);

  // Task 4: Go back
  const handleBackClick = () => navigate(-1);

  if (error) return <div className="container mt-5">Error: {error}</div>;
  if (!gift) return <div className="container mt-5">Loading...</div>;

  const comments = gift.comments || [];

  return (
    <div className="container mt-5">
      <button className="btn btn-secondary mb-3" onClick={handleBackClick}>Back</button>
      <div className="card">
        <div className="card-header">
          <h2 className="details-title">{gift.name}</h2>
        </div>
        <div className="card-body">
          <div className="image-placeholder-large">
            {gift.image ? (
              <img src={gift.image} alt={gift.name} className="product-image-large" />
            ) : (
              <div className="no-image-available-large">No Image Available</div>
            )}
          </div>
          <p><strong>Category:</strong> {gift.category}</p>
          <p><strong>Condition:</strong> {gift.condition}</p>
          <p><strong>Date Added:</strong> {new Date(gift.date_added * 1000).toLocaleDateString()}</p>
          <p><strong>Age (Years):</strong> {gift.age_years}</p>
          <p><strong>Description:</strong> {gift.description}</p>
        </div>
      </div>
      <div className="comments-section mt-4">
        <h3>Comments</h3>
        {comments.length === 0 && <p>No comments yet.</p>}
        {comments.map((c, i) => (
          <div key={i} className="card mb-2">
            <div className="card-body">
              <p><strong>{c.author}:</strong> {c.comment}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DetailsPage;
