import React, { useState, useMemo, useEffect } from 'react';
import { menuData, categories } from '../data/menuData';
import MenuItemCard from '../components/MenuItemCard';
import './Menu.css';

const Menu = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredMenu = useMemo(() => {
    return menuData.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="menu-page">
      <div className="container">
        {/* Page Header */}
        <div className="menu-header">
          <h1>Our Menu</h1>
          <p>Discover our delicious selection of dishes, carefully crafted by our expert chefs</p>
        </div>

        {/* Search Bar */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for dishes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Category Filters */}
        <div className="menu-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="menu-content">
          {filteredMenu.length > 0 ? (
            <div className="grid grid-3">
              {filteredMenu.map(item => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No dishes found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>

        {/* Results Count */}
        {filteredMenu.length > 0 && (
          <div className="results-count">
            <p>Showing {filteredMenu.length} of {menuData.length} dishes</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
