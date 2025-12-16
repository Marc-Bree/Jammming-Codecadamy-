import '../styles/SearchBar.css';
import { useState } from 'react';
import Search from '../static/images/Search.svg';
import greenArrow from '../static/images/greenArrow.svg';

export default function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSearch = (e) => {
    e.preventDefault(); 
    if (onSearch) {
      onSearch(searchTerm);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch(e);
    }
  };

  return (
    <div className="SearchBar">
      <div className="SearchBarInputWrapper">
        <img 
          src={Search} 
          alt="Search" 
          className="SearchIcon" 
        />
        <input
          className="SearchBarInput"
          placeholder="What do you want to play?"
          value={searchTerm}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
        />
      </div>
      <button 
        className="SearchBarBtn" 
        aria-label="Search"
        onClick={handleSearch}
      >
        <img src={greenArrow} alt="Send" className="SendIcon" />
      </button>
    </div>
  );
}