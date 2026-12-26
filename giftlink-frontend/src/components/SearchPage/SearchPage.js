import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { urlConfig } from '../../config';
import './SearchPage.css';

function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('');
  const [condition, setCondition] = useState('');
  const [ageRange, setAgeRange] = useState(6);
  const [searchResults, setSearchResults] = useState([]);
  const navigate = useNavigate();
  const categories = ['Living', 'Bedroom', 'Bathroom', 'Kitchen', 'Office'];
  const conditions = ['New', 'Like New', 'Older'];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${urlConfig.backendUrl}/api/gifts`);
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        setSearchResults(await response.json());
      } catch (error) {
        console.log('Fetch error: ' + error.message);
      }
    };
    fetchProducts();
  }, []);

  const handleSearch = async () => {
    const params = new URLSearchParams({ name: searchQuery, age_years: ageRange, category, condition });
    try {
      const response = await fetch(`${urlConfig.backendUrl}/api/search?${params}`);
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      setSearchResults(await response.json());
    } catch (error) {
      console.log('Search error: ' + error.message);
    }
  };

  const goToDetailsPage = (productId) => {
    navigate(`/app/product/${productId}`);
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="filter-section mb-3 p-3 border rounded">
            <h5>Filters</h5>
            <label>Category</label>
            <select className="form-select dropdown-filter mb-2" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <label>Condition</label>
            <select className="form-select dropdown-filter mb-2" value={condition} onChange={(e) => setCondition(e.target.value)}>
              <option value="">All</option>
              {conditions.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <label>Less than {ageRange} years</label>
            <input type="range" className="form-range age-range-slider" min="1" max="10" value={ageRange} onChange={(e) => setAgeRange(e.target.value)} />
          </div>
          <input type="text" className="form-control search-input mb-2" placeholder="Search for gifts..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          <button className="btn btn-primary search-button mb-3" onClick={handleSearch}>Search</button>
          {searchResults.length === 0 && <div className="alert alert-info">No products found. Please revise your filters.</div>}
          {searchResults.map((product) => (
            <div key={product.id} className="card search-results-card mb-3">
              <img src={product.image} alt={product.name} className="card-img-top" />
              <div className="card-body">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text">{product.description}</p>
                <button className="btn btn-primary" onClick={() => goToDetailsPage(product.id)}>View More</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchPage;
